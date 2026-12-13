import { makeRng, type Rng } from "../../shared/random";

export type Track = { start: number; count: number; cols: number; gaps: number[] };
export type MissingPuzzle = { tracks: Track[] };

type Cfg = { start: (r: Rng) => number; count: number; cols: number; gaps: number; rounds: number };

const CFG: Cfg[] = [
  { start: () => 1, count: 5, cols: 5, gaps: 2, rounds: 3 },
  { start: () => 1, count: 10, cols: 5, gaps: 3, rounds: 3 },
  { start: () => 1, count: 10, cols: 5, gaps: 4, rounds: 3 },
  { start: (r) => r.int(2, 11), count: 10, cols: 5, gaps: 4, rounds: 2 },
  { start: () => 1, count: 20, cols: 5, gaps: 5, rounds: 2 },
  { start: () => 1, count: 20, cols: 5, gaps: 6, rounds: 2 },
  { start: (r) => 10 * r.int(1, 4) + 1, count: 20, cols: 10, gaps: 6, rounds: 1 },
  { start: (r) => 10 * r.int(2, 6) + 1, count: 20, cols: 10, gaps: 7, rounds: 1 },
  { start: (r) => 10 * r.int(0, 7) + 1, count: 30, cols: 10, gaps: 8, rounds: 1 },
  { start: (r) => 10 * r.int(3, 7) + 1, count: 30, cols: 10, gaps: 8, rounds: 1 },
];

export function generate(seed: number, difficulty: number): MissingPuzzle {
  const rng = makeRng(seed);
  const cfg = CFG[Math.min(10, Math.max(1, difficulty)) - 1];
  const tracks: Track[] = [];
  for (let i = 0; i < cfg.rounds; i++) {
    const start = cfg.start(rng);
    // Keep the first number so the child knows where the track starts.
    const positions = rng.sample(
      Array.from({ length: cfg.count - 1 }, (_, k) => k + 1),
      cfg.gaps,
    );
    const gaps = positions.map((p) => start + p).sort((a, b) => a - b);
    tracks.push({ start, count: cfg.count, cols: cfg.cols, gaps });
  }
  return { tracks };
}
