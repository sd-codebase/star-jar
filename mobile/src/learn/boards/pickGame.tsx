import { isValidElement, useMemo } from "react";
import { View } from "react-native";
import { T } from "@/components/ui";
import type { PlayProps } from "@learn/games/types";
import { makePickRounds } from "@learn/shared/pick-rounds";
import { notify } from "../notify";
import { useRounds } from "../rounds";
import { C, Pic, PICS, RoundDots } from "../ui";
import { sized } from "./sized";
import { TapAllBoard } from "./TapAllBoard";

/** The native twin of the web's shared/pickGame.tsx. Same settings, same rounds. */
export function makePickPlay(cfg: any) {
  return function Play({ seed, difficulty, onDone }: PlayProps) {
    const rounds = useMemo(() => makePickRounds(typeof cfg.scenes === "function" ? cfg.scenes(difficulty) : cfg.scenes, seed, difficulty, 3, cfg.counts), [seed, difficulty]);
    const { round, total, miss, next } = useRounds(rounds.length, onDone);
    const r = rounds[round];
    const n = r.things.length;
    const head = cfg.head?.(r.scene);
    return (
      <>
        <RoundDots total={total} done={round} />
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.card, borderRadius: 22, paddingHorizontal: 20, paddingVertical: 8, boxShadow: "0 6px 0 rgba(58,46,87,0.14)" }}>
          {isValidElement(head) ? sized(head, 64) : <Pic id={r.scene.pic} size={84} />}
          <T w={700} style={{ fontSize: 24, color: C.ink, flexShrink: 1 }}>{cfg.ask(r.scene)}</T>
        </View>
        <TapAllBoard
          key={round}
          cols={cfg.cols ? cfg.cols(n) : n <= 4 ? n : Math.ceil(n / 2)}
          things={r.things.map((t) => ({ id: t.id, good: t.good, label: PICS[t.id]?.label ?? t.id, view: (size) => <Pic id={t.id} size={size} /> }))}
          miss={miss}
          wrongText={(t) => cfg.wrong(t.label, r.scene)}
          onFinish={() => {
            notify(cfg.done, true, 1300);
            next(1300);
          }}
        />
      </>
    );
  };
}
