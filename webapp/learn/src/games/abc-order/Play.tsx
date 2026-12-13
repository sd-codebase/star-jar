import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { ALPHABET } from "../../data/alphabet";
import { Pic, picLabel } from "../../art/Pic";
import { OrderBoard } from "../../shared/OrderBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  const words = rounds[round];
  const cards = useMemo(
    () =>
      words.map((w) => {
        const label = picLabel(w);
        return {
          id: w,
          label,
          view: (
            <span className="ob-pw">
              <Pic id={w} size="50%" decorative />
              <span className={`ob-word ${label.length > 6 ? "long" : ""}`}>
                <b className="ao-first">{label[0]}</b>
                {label.slice(1)}
              </span>
            </span>
          ),
        };
      }),
    [words],
  );
  const firsts = words.map((w) => picLabel(w)[0].toUpperCase());
  return (
    <>
      <RoundDots total={total} done={round} />
      {difficulty <= 5 && (
        <div className="ao-line" aria-hidden="true">
          {ALPHABET.map((l) => (
            <span key={l} className={firsts.includes(l) ? "on" : ""}>
              {l}
            </span>
          ))}
        </div>
      )}
      <OrderBoard
        key={round}
        cards={cards}
        seed={seed + round}
        miss={miss}
        wide
        wrongText={(nx) => `Next comes "${nx.label}". ${nx.label[0].toUpperCase()} comes first in the ABC.`}
        onFinish={() => {
          notify("A, B, C! In order!", "success", 1200);
          void next(1300);
        }}
      />
    </>
  );
}
