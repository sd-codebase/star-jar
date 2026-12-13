import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { DAYS, MONTHS } from "../../data/orders";
import { Pic } from "../../art/Pic";
import { OrderBoard } from "../../shared/OrderBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "../../shared/pick-game.css";

const dayColor = Object.fromEntries(DAYS.map((d) => [d.name, d.color]));
const monthPic = Object.fromEntries(MONTHS.map((m) => [m.name, m.pic]));

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const r = rounds[round];
  const cards = useMemo(
    () =>
      r.names.map((name) => ({
        id: name,
        label: name,
        view:
          r.kind === "days" ? (
            <span className="ob-pw" style={{ background: dayColor[name], borderRadius: 12 }}>
              <span className="ob-word">{name.slice(0, 3)}</span>
              <span className="ob-words">{name}</span>
            </span>
          ) : (
            <span className="ob-pw">
              <Pic id={monthPic[name]} size="48%" decorative />
              <span className="ob-word">{name.slice(0, 3)}</span>
            </span>
          ),
      })),
    [r],
  );
  return (
    <>
      <RoundDots total={total} done={round} />
      <p className="pk-ask">{r.kind === "days" ? `Start with ${r.names[0]}` : `Start with ${r.names[0]}`}</p>
      <OrderBoard
        key={round}
        cards={cards}
        seed={seed + round}
        miss={miss}
        wrongText={(n) => `What comes next? It is ${n.label}.`}
        onFinish={() => {
          notify(r.kind === "days" ? "The days are in order!" : "The months are in order!", "success", 1200);
          void next(1300);
        }}
      />
    </>
  );
}
