import { makeRng, type Rng } from "../../shared/random";

/**
 * Full House (Housie / Tambola).
 * A ticket has 3 rows and 9 columns. Each row has 5 numbers. 15 numbers in all.
 * Column 1 holds 1-9, column 2 holds 10-19, ... column 9 holds 80-90.
 * Numbers in a column go up from top to bottom.
 */
export const ROWS = 3;
export const COLS = 9;
export const MAX_NUMBER = 90;

/** cells[row][col] is a number, or null for an empty box. */
export type Ticket = { cells: (number | null)[][] };

export const PRIZES = ["early5", "top", "middle", "bottom", "full"] as const;
export type Prize = (typeof PRIZES)[number];
export const PRIZE_NAMES: Record<Prize, string> = {
  early5: "Early Five",
  top: "Top Line",
  middle: "Middle Line",
  bottom: "Bottom Line",
  full: "Full House",
};

export function columnRange(col: number): [number, number] {
  if (col === 0) return [1, 9];
  if (col === COLS - 1) return [80, 90];
  return [col * 10, col * 10 + 9];
}

/** One valid ticket. */
export function makeTicket(rng: Rng): Ticket {
  for (;;) {
    // 1. How many numbers in each column: at least 1, at most 3, 15 in all.
    const counts = Array(COLS).fill(1);
    let extra = 15 - COLS;
    while (extra > 0) {
      const c = rng.int(0, COLS - 1);
      if (counts[c] < 3) {
        counts[c]++;
        extra--;
      }
    }
    // 2. Pick rows for each column so every row ends with exactly 5 numbers.
    //    Fill the fullest columns first. Prefer the emptiest rows.
    const rowCount = [0, 0, 0];
    const layout: boolean[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const order = rng.shuffle([...Array(COLS).keys()]).sort((a, b) => counts[b] - counts[a]);
    let ok = true;
    for (const c of order) {
      const rows = rng
        .shuffle([0, 1, 2])
        .filter((r) => rowCount[r] < 5)
        .sort((a, b) => rowCount[a] - rowCount[b])
        .slice(0, counts[c]);
      if (rows.length < counts[c]) {
        ok = false;
        break;
      }
      for (const r of rows) {
        layout[r][c] = true;
        rowCount[r]++;
      }
    }
    if (!ok || rowCount.some((n) => n !== 5)) continue;

    // 3. Pick the numbers. Sort each column top to bottom.
    const cells: (number | null)[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    for (let c = 0; c < COLS; c++) {
      const [lo, hi] = columnRange(c);
      const pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
      const nums = rng.sample(pool, counts[c]).sort((a, b) => a - b);
      let k = 0;
      for (let r = 0; r < ROWS; r++) if (layout[r][c]) cells[r][c] = nums[k++];
    }
    return { cells };
  }
}

export type Game = { tickets: Ticket[]; calls: number[] };

/** Tickets for each player, and the order the numbers will be called. */
export function generate(seed: number, players: number): Game {
  const rng = makeRng(seed);
  const tickets = Array.from({ length: players }, () => makeTicket(rng));
  const calls = rng.shuffle(Array.from({ length: MAX_NUMBER }, (_, i) => i + 1));
  return { tickets, calls };
}

export const ticketNumbers = (t: Ticket): number[] => t.cells.flat().filter((n): n is number => n !== null);

/** Which prizes this ticket has, counting only the numbers in `marked`. */
export function prizesDone(t: Ticket, marked: Set<number>): Prize[] {
  const has = (n: number | null) => n !== null && marked.has(n);
  const rowDone = (r: number) => t.cells[r].every((n) => n === null || marked.has(n));
  const out: Prize[] = [];
  if (ticketNumbers(t).filter((n) => marked.has(n)).length >= 5) out.push("early5");
  if (rowDone(0)) out.push("top");
  if (rowDone(1)) out.push("middle");
  if (rowDone(2)) out.push("bottom");
  if (t.cells.flat().every((n) => n === null || has(n))) out.push("full");
  return out;
}
