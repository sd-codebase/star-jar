import { useMemo } from "react";
import type { PlayProps } from "../types";
import { PLANETS } from "../../data/orders";
import { Planet } from "./Planet";
import { Pic } from "../../art/Pic";
import { OrderBoard } from "../../shared/OrderBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

/**
 * Planet Line-up. 2 rounds. Tap the planets in order, starting next to the Sun.
 * Level 1-3: the first 4 planets. Level 4-7: 6. Level 8-10: all 8.
 * Level 1-5 show a small guide line. Level 6-10 do not.
 */
export function Play({ seed, difficulty, onDone }: PlayProps) {
  const n = difficulty <= 3 ? 4 : difficulty <= 7 ? 6 : 8;
  const { round, total, miss, next } = useRounds(2, onDone);
  const planets = useMemo(() => PLANETS.slice(0, n), [n]);
  const cards = useMemo(
    () =>
      planets.map((p) => ({
        id: p.name,
        label: p.name,
        view: (
          <span className="ob-pw">
            <Planet name={p.name} />
            <span className="ob-words">{p.name}</span>
          </span>
        ),
      })),
    [planets],
  );
  return (
    <>
      <RoundDots total={total} done={round} />
      {difficulty <= 5 && (
        <div className="pl-guide" aria-label="Guide">
          <Pic id="sun" size={36} decorative />
          {planets.map((p) => (
            <span key={p.name} className="pl-step">
              <Planet name={p.name} small />
              <span>{p.name}</span>
            </span>
          ))}
        </div>
      )}
      <OrderBoard
        key={round}
        cards={cards}
        seed={seed + round * 7}
        miss={miss}
        wrongText={(nx) => `The next planet from the Sun is ${nx.label}.`}
        onFinish={() => {
          notify("All the planets are lined up!", "success", 1300);
          void next(1300);
        }}
      />
    </>
  );
}
