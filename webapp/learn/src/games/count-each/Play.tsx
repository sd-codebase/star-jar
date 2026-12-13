import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, plural } from "./generator";
import { itemsIn } from "../../art/registry";
import { Pic, picLabel } from "../../art/Pic";
import { makeRng } from "../../shared/random";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { sounds } from "../../shared/sounds";
import "./style.css";

/** Theme pages, like "I Spy Counting.pdf". All are emojis from 2020 or older. */
export const ISPY_THEMES: { name: string; ids: string[] }[] = [
  { name: "I spy on the farm", ids: ["cow", "pig", "sheep", "horse", "chicken", "tractor"] },
  { name: "I spy in the sea", ids: ["fish", "octopus", "crab", "whale", "turtle", "dolphin"] },
  { name: "I spy birds", ids: ["owl", "parrot", "penguin", "eagle", "flamingo", "duck"] },
  { name: "I spy balls", ids: ["football", "basketball", "baseball", "volleyball", "rugby-ball", "tennis"] },
  { name: "I spy flowers", ids: ["flower", "sunflower", "tulip", "rose", "daisy", "hibiscus"] },
  { name: "I spy bugs", ids: ["ladybug", "bee", "butterfly", "ant", "snail", "spider"] },
];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { puzzle, theme } = useMemo(() => {
    // Most puzzles are an I Spy theme page. Some keep the old mix of everything.
    const rng = makeRng(seed ^ 0x51ab);
    const theme = rng.chance(0.7) ? rng.pick(ISPY_THEMES) : null;
    const ids = theme ? theme.ids : itemsIn("fruit", "veg", "animal", "bug", "sea", "thing", "vehicle", "nature").map((i) => i.id);
    return { puzzle: generate(seed, difficulty, ids), theme };
  }, [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.kinds.length, onDone);
  const choice = useChoice<number>();
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const kind = puzzle.kinds[round];
  const label = plural(picLabel(kind.itemId));

  const toggle = (i: number) => {
    sounds.tap();
    setTicked((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === kind.count) {
      choice.markRight(n);
      void next(1100).then(choice.reset);
    } else {
      miss();
      choice.markWrong(n);
    }
  };

  const size = `${Math.min(14, 70 / puzzle.cols)}%`;

  return (
    <>
      <RoundDots total={total} done={round} />
      {theme && <p className="ce-theme">{theme.name}</p>}
      <div className="play-card ce-scatter" style={{ aspectRatio: "4 / 3" }}>
        {puzzle.spots.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`ce-spot ${ticked.has(i) ? "ticked" : ""}`}
            style={{ left: `${7 + s.x * 0.86}%`, top: `${8 + s.y * 0.84}%`, width: size }}
            onClick={() => toggle(i)}
            aria-label={`${picLabel(puzzle.kinds[s.kind].itemId)}${ticked.has(i) ? ", counted" : ""}`}
          >
            <Pic id={puzzle.kinds[s.kind].itemId} preferArt size="100%" decorative style={{ transform: `rotate(${s.rot}deg)` }} />
            {ticked.has(i) && <span className="ce-tick">✓</span>}
          </button>
        ))}
      </div>
      <div className="ce-ask">
        <Pic id={kind.itemId} preferArt size={64} decorative />
        <span>How many {label}?</span>
        <button type="button" className="ce-clear" onClick={() => setTicked(new Set())} aria-label="Clear ticks">
          ↺
        </button>
      </div>
      <div className="choices">
        {kind.choices.map((n) => (
          <ChoiceButton key={`${round}-${n}`} state={choice.stateOf(n)} onClick={() => pick(n)} className="ce-num" label={String(n)}>
            {n}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
