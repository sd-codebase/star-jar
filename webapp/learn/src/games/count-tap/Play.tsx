import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { itemsIn } from "../../art/registry";
import { Pic } from "../../art/Pic";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";

const EXTRA = ["dinosaur", "balloon", "duck", "ladybug", "butterfly", "strawberry", "car", "star"];

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => {
    // Old drawn pictures, and emoji things from the counting books (dinosaurs, balloons, ducks).
    const ids = [...itemsIn("fruit", "veg", "animal", "bug", "sea", "thing", "nature").map((i) => i.id), ...EXTRA];
    return generate(seed, difficulty, ids);
  }, [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const choice = useChoice<number>();
  const r = puzzle.rounds[round];

  const pick = (n: number) => {
    if (choice.locked) return;
    if (n === r.count) {
      choice.markRight(n);
      if (n === 0) notify("Yes! None at all. That is zero.", "success", 1300);
      void next(n === 0 ? 1400 : 900).then(choice.reset);
    } else {
      miss();
      choice.markWrong(n);
    }
  };

  const size = r.count > 10 ? 46 : r.count > 8 ? 64 : r.count > 4 ? 80 : 100;
  // More than 10: neat rows of 5, so big numbers are easy to count.
  const rows = r.count > 10;

  return (
    <>
      <RoundDots total={total} done={round} />
      <div className={`play-card count-box ${rows ? "rows" : ""}`} aria-label={r.count ? `Some ${r.itemId} pictures` : "An empty box"} style={r.count ? undefined : { minHeight: "calc(120px * var(--fit))", minWidth: "calc(200px * var(--fit))" }}>
        {Array.from({ length: r.count }, (_, i) => (
          <Pic key={`${round}-${i}`} id={r.itemId} preferArt size={size} decorative style={rows ? undefined : { transform: `rotate(${((i * 37) % 21) - 10}deg)` }} />
        ))}
      </div>
      <div className="choices">
        {r.choices.map((n) => (
          <ChoiceButton key={n} state={choice.stateOf(n)} onClick={() => pick(n)} className="num-choice" label={String(n)}>
            {n}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
