import { isValidElement, useMemo, type ReactNode } from "react";
import { View } from "react-native";
import type { PlayProps } from "@learn/games/types";
import { makeSortRounds } from "@learn/shared/sort-rounds";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { Pic, PICS, RoundDots } from "../ui";
import { sized } from "./sized";
import { SortBoard, ZoneName } from "./SortBoard";

/** The native twin of the web's shared/sortGame.tsx. Same settings, same rounds. */
export function makeSortPlay(cfg: any) {
  const view = (id: string, size: number): ReactNode => {
    const custom = cfg.view?.(id);
    return isValidElement(custom) ? sized(custom, size) : <Pic id={id} size={size} />;
  };
  const label = (id: string): string => cfg.label?.(id) ?? PICS[id]?.label ?? id;
  return function Play({ seed, difficulty, onDone }: PlayProps) {
    const rounds = useMemo(() => makeSortRounds(cfg, seed, difficulty), [seed, difficulty]);
    const { round, total, miss, next } = useRounds(rounds.length, onDone);
    const r = rounds[round];
    const binOf = Object.fromEntries(r.things.map((t) => [t.id, t.bin]));
    const byId = Object.fromEntries(r.bins.map((b) => [b.id, b]));
    return (
      <>
        <RoundDots total={total} done={round} />
        <SortBoard
          key={round}
          row={cfg.className === "oh"}
          items={r.things.map((t) => ({ id: t.id, label: label(t.id), view: (size) => view(t.id, size) }))}
          zones={r.bins.map((b) => ({
            id: b.id,
            label: b.label,
            head: (width, k) => {
              const custom = cfg.head?.(b);
              if (isValidElement(custom)) return sized(custom, Math.min(96, width) * k);
              return (
                <View style={{ alignItems: "center" }}>
                  <Pic id={b.pic} size={44 * k} />
                  <ZoneName name={b.label} width={width} size={r.bins.length >= 4 ? 14 : 16} />
                </View>
              );
            },
          }))}
          fits={(item, zone) => binOf[item] === zone}
          wrongText={(item) => (cfg.wrong ? cfg.wrong(item.label, byId[binOf[item.id]]) : `The ${item.label} goes in ${byId[binOf[item.id]].label}.`)}
          miss={miss}
          onFinish={() => {
            notify(cfg.done ?? "All sorted!", true, 1300);
            next(1300);
          }}
        />
      </>
    );
  };
}
