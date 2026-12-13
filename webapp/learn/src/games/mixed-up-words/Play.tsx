import { useEffect, useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { spellWords } from "../../data/picture-words";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { sounds } from "../../shared/sounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty, spellWords()), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<number>();
  const r = puzzle.rounds[round];
  /** Tile indexes used so far, in order. */
  const [used, setUsed] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setUsed([]);
    setDone(false);
  }, [r.word, round]);

  const tap = (i: number) => {
    if (done || used.includes(i)) return;
    const want = r.word[used.length];
    if (r.tiles[i] === want) {
      sounds.pop();
      const nextUsed = [...used, i];
      setUsed(nextUsed);
      if (nextUsed.length === r.word.length) {
        setDone(true);
        sounds.good();
        void next(1500);
      }
    } else {
      miss();
      choice.markWrong(i);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card mx-card">
        <Pic id={r.itemId} preferArt size="min(190px, 44vw)" decorative />
        <span className={`mx-slots ${done ? "done" : ""}`}>
          {r.word.split("").map((_, k) => (
            <span key={k} className={`mx-slot ${k === used.length && !done ? "active" : ""}`}>
              {k < used.length ? r.tiles[used[k]] : ""}
            </span>
          ))}
        </span>
      </div>
      <div className="choices mx-tiles">
        {r.tiles.map((l, i) => (
          <ChoiceButton
            key={`${round}-${i}`}
            state={used.includes(i) ? "right" : choice.stateOf(i)}
            onClick={() => tap(i)}
            className={`mx-tile ${used.includes(i) ? "used" : ""}`}
            label={l}
          >
            {l}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
