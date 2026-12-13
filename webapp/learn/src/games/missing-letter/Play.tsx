import { useEffect, useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { pictureWords } from "../../data/picture-words";
import { Art } from "../../art/Art";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty, pictureWords()), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];
  // How many blanks are filled in this round.
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    setFilled(0);
  }, [r.word, round]);

  const blankAt = r.blanks[filled];
  const answer = blankAt === undefined ? "" : r.word[blankAt];

  const pick = (l: string) => {
    if (choice.locked || blankAt === undefined) return;
    if (l === answer) {
      choice.markRight(l);
      const now = filled + 1;
      if (now >= r.blanks.length) {
        setFilled(now);
        void next(1300).then(choice.reset);
      } else {
        window.setTimeout(() => {
          setFilled(now);
          choice.reset();
        }, 600);
      }
    } else {
      miss();
      choice.markWrong(l);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card ml-card">
        <Art id={r.itemId} size="min(200px, 46vw)" decorative />
        <span className="ml-word" aria-hidden>
          {r.word.split("").map((ch, i) => {
            const k = r.blanks.indexOf(i);
            const open = k >= filled;
            return (
              <span key={i} className={k === -1 ? "ml-ch" : open ? `ml-ch ml-gap ${k === filled ? "active" : ""}` : "ml-ch ml-done"}>
                {k !== -1 && open ? "" : ch}
              </span>
            );
          })}
        </span>
      </div>
      <div className="choices">
        {(r.choices[Math.min(filled, r.choices.length - 1)] ?? []).map((l) => (
          <ChoiceButton key={`${filled}-${l}`} state={choice.stateOf(l)} onClick={() => pick(l)} className="ml-letter" label={l}>
            {l}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
