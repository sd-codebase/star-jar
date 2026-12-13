import { makeRng } from "../../shared/random";
import { ALPHABET, LETTER_WORDS, LOOK_ALIKES } from "../../data/alphabet";

export type PuzzleRound = { letters: string[]; pieceOrder: string[] };
export type LetterPuzzle = {
  rounds: PuzzleRound[];
  /** Low levels show the picture on the small piece too. So the child can match pictures. */
  picOnPiece: boolean;
  /** The main picture for each letter. */
  pics: Record<string, string>;
};

/** Letters with small look-alikes (b d p q, m n…). Hard levels use these together. */
const TRICKY = Object.keys(LOOK_ALIKES).map((l) => l.toUpperCase());

/**
 * 2 rounds. Each round has some puzzle cards: a big letter with a picture.
 * The child drags the small letter piece to finish each card.
 * Level 1-3: 3 cards, picture on both halves. 4-7: 4 cards, picture on the big half only. 8-10: 4 cards of look-alike letters.
 */
export function generate(seed: number, difficulty: number): LetterPuzzle {
  const rng = makeRng(seed);
  const n = difficulty <= 3 ? 3 : 4;
  const pool = difficulty >= 8 ? TRICKY : ALPHABET;
  const picked = rng.sample(pool, n * 2);
  const rounds = [picked.slice(0, n), picked.slice(n)].map((letters) => ({ letters, pieceOrder: rng.shuffle(letters) }));
  const pics: Record<string, string> = {};
  for (const l of picked) pics[l] = LETTER_WORDS[l][0];
  return { rounds, picOnPiece: difficulty <= 3, pics };
}
