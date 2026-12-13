import { useMemo } from "react";
import type { PlayProps } from "../types";
import { endingOf, generate } from "./generator";
import { Pic, picLabel } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

/** A word with its rhyme ending in colour, like c + "at". */
function Word({ id, colour }: { id: string; colour: boolean }) {
  const w = picLabel(id);
  const e = endingOf(id);
  if (!colour || !e) return <span className="rt-word">{w}</span>;
  return (
    <span className="rt-word">
      {w.slice(0, w.length - e.length)}
      <b>{w.slice(w.length - e.length)}</b>
    </span>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<string>();
  const r = puzzle.rounds[round];

  const pick = (w: string) => {
    if (choice.locked) return;
    if (w === r.answer) {
      choice.markRight(w);
      notify(`${picLabel(r.prompt)} and ${picLabel(r.answer)} rhyme!`, "success", 1300);
      void next(1300).then(choice.reset);
    } else {
      miss();
      choice.markWrong(w);
    }
  };

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className="play-card rt-prompt">
        <Pic id={r.prompt} size="min(100px, 24vw)" decorative />
        <Word id={r.prompt} colour={puzzle.showEnding} />
      </div>
      <div className={`rt-choices n${r.choices.length}`}>
        {r.choices.map((w) => (
          <ChoiceButton key={w} state={choice.stateOf(w)} onClick={() => pick(w)} className="rt-choice" label={picLabel(w)}>
            <Pic id={w} size="56%" decorative />
            <Word id={w} colour={puzzle.showEnding} />
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
