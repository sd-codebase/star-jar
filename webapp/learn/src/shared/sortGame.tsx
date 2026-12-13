import { useMemo, type ReactNode } from "react";
import type { PlayProps } from "../games/types";
import { makeRng } from "./random";
import { useRounds } from "./rounds";
import { SortBoard } from "./SortBoard";
import { RoundDots } from "./ui";
import { notify } from "./notify";
import { Pic, picLabel } from "../art/Pic";

/** One box to sort into. `items` are picture ids (or text, if the game draws its own items). */
export type Bin = { id: string; label: string; pic: string; items: string[] };
/** A set of boxes that go together, like Farm / Wild / Sea. */
export type BinSet = { bins: Bin[]; from?: number; to?: number };

export type SortConfig = {
  sets: BinSet[];
  /** How many boxes at this level. */
  bins: (level: number) => number;
  /** How many things go in each box at this level. */
  per: (level: number) => number;
  rounds?: number;
  /** Draw a thing. Default: its picture. */
  view?: (id: string) => ReactNode;
  label?: (id: string) => string;
  /** The note after a wrong drop. */
  wrong?: (thing: string, bin: Bin) => string;
  done?: string;
  /** Draw a box top. Default: the box picture and its word. */
  head?: (bin: Bin) => ReactNode;
  /** A class on the board, for games that change the layout. */
  className?: string;
};

export type SortRound = { bins: Bin[]; things: { id: string; bin: string }[] };

/** Make the rounds for a sort game. Same seed, same rounds. */
export function makeSortRounds(cfg: SortConfig, seed: number, level: number): SortRound[] {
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

/** Build the Play screen for a sort game from its settings. */
export function makeSortPlay(cfg: SortConfig) {
  const view = cfg.view ?? ((id: string) => <Pic id={id} size="100%" decorative />);
  const label = cfg.label ?? picLabel;
  return function Play({ seed, difficulty, onDone }: PlayProps) {
    const rounds = useMemo(() => makeSortRounds(cfg, seed, difficulty), [seed, difficulty]);
    const { round, total, miss, next } = useRounds(rounds.length, onDone);
    const r = rounds[round];
    const binOf = Object.fromEntries(r.things.map((t) => [t.id, t.bin]));
    const byId = Object.fromEntries(r.bins.map((b) => [b.id, b]));
    return (
      <div className={`sort-game ${cfg.className ?? ""}`}>
        <RoundDots total={total} done={round} />
        <SortBoard
          key={round}
          cols={r.bins.length}
          compact={r.bins.length >= 4}
          small={r.things.length / r.bins.length > 2}
          items={r.things.map((t) => ({ id: t.id, label: label(t.id), view: view(t.id) }))}
          zones={r.bins.map((b) => ({
            id: b.id,
            label: b.label,
            head: cfg.head ? (
              cfg.head(b)
            ) : (
              <>
                <Pic id={b.pic} size={44} decorative />
                <span>{b.label}</span>
              </>
            ),
          }))}
          fits={(item, zone) => binOf[item] === zone}
          wrongText={(item) => (cfg.wrong ? cfg.wrong(item.label, byId[binOf[item.id]]) : `The ${item.label} goes in ${byId[binOf[item.id]].label}.`)}
          miss={miss}
          onFinish={() => {
            notify(cfg.done ?? "All sorted!", "success", 1300);
            void next(1300);
          }}
        />
      </div>
    );
  };
}
