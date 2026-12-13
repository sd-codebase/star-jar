import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { TapAllBoard } from "../../shared/TapAllBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const n = r.tiles.length;
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="pk-ask" key={`t${round}`}>{r.theme}</p>
      <TapAllBoard
        key={round}
        cols={n === 6 ? 3 : n === 9 ? 3 : 4}
        size={96}
        things={r.tiles.map((t) => ({ id: t.key, good: t.twin, label: picLabel(t.id), view: <Pic id={t.id} size="100%" decorative /> }))}
        miss={miss}
        wrongText={() => "There is only one of those. Find the two that are the same."}
        onFinish={() => {
          notify("Twins found!", "success", 1200);
          void next(1300);
        }}
      />
    </>
  );
}
