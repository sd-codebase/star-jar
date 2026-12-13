import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { SENSES } from "../../data/quiet-book";
import { Pic, picLabel } from "../../art/Pic";
import { SortBoard } from "../../shared/SortBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";

const bySense = Object.fromEntries(SENSES.map((s) => [s.id, s]));

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  const senseOf = Object.fromEntries(r.things.map((t) => [t.id, t.sense]));
  return (
    <>
      <RoundDots total={total} done={round} />
      <SortBoard
        key={round}
        cols={r.senses.length === 3 ? 3 : 5}
        small
        items={r.things.map((t) => ({ id: t.id, label: picLabel(t.id), view: <Pic id={t.id} size="100%" decorative /> }))}
        zones={r.senses.map((s) => ({
          id: s,
          label: s,
          head: (
            <>
              <Pic id={bySense[s].pic} size={44} decorative />
              <span>{s}</span>
            </>
          ),
        }))}
        fits={(item, zone) => senseOf[item] === zone}
        wrongText={(item) => `We ${senseOf[item.id]} a ${item.label}.`}
        miss={miss}
        onFinish={() => {
          notify("Great senses!", "success", 1300);
          void next(1300);
        }}
      />
    </>
  );
}
