import { makeRng } from "../../shared/random";

/**
 * "more": the frame has n dots. How many more make the total (5 or 10)?
 * "take": 10 dots, k are crossed out. How many are left?
 * "pair": four number cards. Tap the two that make 10.
 */
export type TenRound =
  | { kind: "more"; total: 5 | 10; n: number; answer: number; choices: number[] }
  | { kind: "take"; k: number; answer: number; choices: number[] }
  | { kind: "pair"; cards: number[]; pair: [number, number] };
export type TenPuzzle = { rounds: TenRound[] };

const near = (rng: ReturnType<typeof makeRng>, answer: number, max: number, n: number) =>
  rng.shuffle([answer, ...rng.shuffle([answer - 1, answer + 1, answer - 2, answer + 2, answer + 3].filter((k) => k >= 0 && k <= max && k !== answer)).slice(0, n - 1)]);

/**
 * 5 rounds. From "Addition.pdf" (10 frame adding) and "Subtraction.pdf" (10 frame subtraction).
 * Level 1-3: how many more make 10? Level 4-7: make 5, make 10, and 10 take away.
 * Level 8-10: find two cards that make 10, and make 10.
 */
export function generate(seed: number, difficulty: number): TenPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const nc = d <= 3 ? 3 : 4;
  const rounds = Array.from({ length: 5 }, (_, i): TenRound => {
    const kind = d <= 3 ? "more" : d <= 7 ? (["more", "take", "more", "take", "more"] as const)[i] : i % 2 === 0 ? "pair" : "more";
    if (kind === "take") {
      const k = rng.int(1, 9);
      return { kind, k, answer: 10 - k, choices: near(rng, 10 - k, 10, nc) };
    }
    if (kind === "pair") {
      const a = rng.int(1, 9);
      // Three wrong cards. None of them makes 10 with another card.
      const cards = [a, 10 - a];
      for (const w of rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
        if (cards.length >= 4) break;
        if (cards.every((c) => c + w !== 10) && !cards.includes(w)) cards.push(w);
      }
      return { kind, cards: rng.shuffle(cards), pair: [a, 10 - a] };
    }
    const total: 5 | 10 = d >= 4 && d <= 7 && i === 0 ? 5 : 10;
    const n = rng.int(1, total - 1);
    return { kind: "more", total, n, answer: total - n, choices: near(rng, total - n, total, nc) };
  });
  return { rounds };
}
