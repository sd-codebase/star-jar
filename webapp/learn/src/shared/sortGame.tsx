import { useMemo, type ReactNode } from "react";
import type { PlayProps } from "../games/types";
import { makeSortRounds, type Bin, type BinSet, type SortRound, type SortRules } from "./sort-rounds";
import { useRounds } from "./rounds";
import { SortBoard } from "./SortBoard";
import { RoundDots } from "./ui";
import { notify } from "./notify";
import { Pic, picLabel } from "../art/Pic";

export type { Bin, BinSet };

export type SortConfig = SortRules & {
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

export { makeSortRounds };
export type { SortRound };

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
