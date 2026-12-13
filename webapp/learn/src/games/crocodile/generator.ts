import { makeRng } from "../../shared/random";

export type Sign = "<" | ">" | "=";
/** pics: show dots instead of numbers (easy levels). */
export type CrocRound = { a: number; b: number; sign: Sign; pics: boolean };
export type CrocPuzzle = { rounds: CrocRound[]; signs: Sign[] };

export const signOf = (a: number, b: number): Sign => (a < b ? "<" : a > b ? ">" : "=");

/**
 * 6 rounds. The crocodile eats the bigger number. From "Comparing.pdf" (Write the correct sign).
 * Level 1-3: dots up to 5. Only < and >.
 * Level 4-7: numbers up to 10. = can come up.
 * Level 8-10: numbers up to 50, often close (34 and 43).
 */
export function generate(seed: number, difficulty: number): CrocPuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const max = d <= 3 ? 5 : d <= 7 ? 10 : 50;
  const signs: Sign[] = d <= 3 ? ["<", ">"] : ["<", ">", "="];
  const rounds = Array.from({ length: 6 }, (): CrocRound => {
    const a = rng.int(1, max);
    let b: number;
    if (d >= 4 && rng.chance(0.2)) b = a;
    else if (d >= 8 && a >= 10 && a % 10 !== 0 && Math.floor(a / 10) !== a % 10 && rng.chance(0.5)) b = Number(String(a).split("").reverse().join(""));
    else {
      do b = rng.int(1, max);
      while (b === a);
    }
    return { a, b, sign: signOf(a, b), pics: d <= 3 };
  });
  return { rounds, signs };
}
