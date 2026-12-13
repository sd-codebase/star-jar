import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { Pic } from "../../art/Pic";
import { OrderBoard } from "../../shared/OrderBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "../../shared/pick-game.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const cards = useMemo(
    () =>
      r.steps.map((s, i) => ({
        id: `${i}`,
        label: s.words,
        view: (
          <span className="ob-pw">
            <Pic id={s.pic} size="62%" decorative />
            <span className="ob-words">{s.words}</span>
          </span>
        ),
      })),
    [r],
  );
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="pk-ask">{r.name}</p>
      <OrderBoard
        key={round}
        cards={cards}
        seed={seed + round}
        miss={miss}
        wrongText={(n) => `What comes next? Look for "${n.label}".`}
        onFinish={() => {
          notify("Just right!", "success", 1200);
          void next(1300);
        }}
      />
    </>
  );
}
