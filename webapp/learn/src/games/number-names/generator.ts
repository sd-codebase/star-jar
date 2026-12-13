import { makeRng } from "../../shared/random";
import { nearNumbers, numberWord } from "../../data/numbers";

/** "word": see 7, tap "Seven". "digit": see "Forty Three", tap 43. */
export type NameRound = { n: number; ask: "word" | "digit"; choices: number[] };
export type NamePuzzle = { rounds: NameRound[] };

/**
 * 5 rounds. From "Match Numbers.pdf" (Match Number to Name), "Number Flashcards.pdf" and "Numbers 1-100.pdf".
 * Level 1-3: 0-10, see the number, tap its word, 3 choices.
 * Level 4-7: 11-20, 4 choices. Close words like Fourteen and Forty can show.
 * Level 8-10: 21-100. See the word, tap the number. Close numbers like 34 and 43.
 */
export function generate(seed: number, difficulty: number): NamePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const [lo, hi] = d <= 3 ? [0, 10] : d <= 7 ? [11, 20] : [21, 100];
  const nChoices = d <= 3 ? 3 : 4;
  const range = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  const picks = rng.sample(range, 5);
  const rounds = picks.map((n): NameRound => {
    // Close numbers first, so the child must really read. Then any number in the range.
    const near = rng.shuffle(nearNumbers(n, d <= 3 ? 10 : 100).filter((k) => (d <= 3 ? true : k >= 10)));
    const far = rng.shuffle(range.filter((k) => k !== n));
    const wrong = [...new Set([...near.slice(0, d >= 4 ? 2 : 1), ...far])].filter((k) => k !== n).slice(0, nChoices - 1);
    return { n, ask: d >= 8 ? "digit" : "word", choices: rng.shuffle([n, ...wrong]) };
  });
  return { rounds };
}

export { numberWord };
