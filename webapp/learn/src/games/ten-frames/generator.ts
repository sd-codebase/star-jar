import { makeRng } from "../../shared/random";

/** "count": see the dots, tap how many. "fill": put n dots in the empty frames. */
/** pic: pictures in the boxes instead of dots, like "Ten Frame Cards.pdf". */
export type FrameRound = { n: number; mode: "count" | "fill"; choices: number[]; color: string; pic?: string };

export const FRAME_PICS = ["star", "strawberry", "flower", "apple", "ladybug"];
export type FramePuzzle = { rounds: FrameRound[]; frames: 1 | 2 };

const COLORS = ["#ef4444", "#3b82f6", "#16a34a", "#a855f7", "#f97316", "#db2777"];

/**
 * 4 rounds. From "Counting.pdf" (Ten Frame Counting, Draw the Dots) and "Count and Match.pdf".
 * Level 1-3: 1-5, one frame, count only, 3 choices.
 * Level 4-7: 1-10, one frame. Rounds 2 and 4 ask the child to fill the frame.
 * Level 8-10: 11-20, two frames. Rounds 2 and 4 are fill rounds.
 */
export function generate(seed: number, difficulty: number): FramePuzzle {
  const rng = makeRng(seed);
  const d = Math.max(1, Math.min(10, Math.round(difficulty)));
  const [lo, hi] = d <= 3 ? [1, 5] : d <= 7 ? [1, 10] : [11, 20];
  const nChoices = d <= 3 ? 3 : 4;
  const colors = rng.shuffle(COLORS);
  // Different numbers each round, so every round feels new.
  const ns = rng.sample(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), 4);
  const rounds = ns.map((n, i): FrameRound => {
    const mode = d >= 4 && i % 2 === 1 ? "fill" : "count";
    // Wrong answers sit close by: up to 3 more or less. Never below 1.
    // There are always at least 3 of them, so this never runs short.
    const near = [-3, -2, -1, 1, 2, 3].map((k) => n + k).filter((k) => k >= 1);
    const wrong = rng.shuffle(near).slice(0, nChoices - 1);
    // From level 4, count rounds 3 and 5 show pictures.
    const pic = d >= 4 && mode === "count" && i % 2 === 0 && i > 0 ? FRAME_PICS[(n + i) % FRAME_PICS.length] : undefined;
    return { n, mode, choices: rng.shuffle([n, ...wrong]), color: colors[i % colors.length], pic };
  });
  return { rounds, frames: d >= 8 ? 2 : 1 };
}
