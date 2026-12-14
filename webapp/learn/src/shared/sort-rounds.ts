/** Plain round-making rules, shared with the phone app. No web code here. */
import { makeRng } from "./random";

/** One box to sort into. `items` are picture ids (or text, if the game draws its own items). */
export type Bin = { id: string; label: string; pic: string; items: string[] };
/** A set of boxes that go together, like Farm / Wild / Sea. */
export type BinSet = { bins: Bin[]; from?: number; to?: number };

/** What decides the rounds; the screens add their own drawing settings. */
export type SortRules = {
  sets: BinSet[];
  /** How many boxes at this level. */
  bins: (level: number) => number;
  /** How many things go in each box at this level. */
  per: (level: number) => number;
  rounds?: number;
};

export type SortRound = { bins: Bin[]; things: { id: string; bin: string }[] };

/** Make the rounds for a sort game. Same seed, same rounds. */
export function makeSortRounds(cfg: SortRules, seed: number, level: number): SortRound[] {
  const rng = makeRng(seed);
  const sets = cfg.sets.filter((s) => (s.from ?? 1) <= level && level <= (s.to ?? 10));
  const n = cfg.rounds ?? 2;
  const rounds: SortRound[] = [];
  let last = -1;
  for (let r = 0; r < n; r++) {
    let pick = rng.int(0, sets.length - 1);
    if (sets.length > 1 && pick === last) pick = (pick + 1) % sets.length;
    last = pick;
    const set = sets[pick];
    const bins = rng.sample(set.bins, Math.min(cfg.bins(level), set.bins.length));
    const per = cfg.per(level);
    const things = rng.shuffle(bins.flatMap((b) => rng.sample(b.items, Math.min(per, b.items.length)).map((id) => ({ id, bin: b.id }))));
    rounds.push({ bins, things });
  }
  return rounds;
}
