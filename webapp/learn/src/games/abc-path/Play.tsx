import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { PathBoard } from "./PathBoard";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const show = (l: string) => (puzzle.small ? l.toLowerCase() : l);
  return (
    <PathBoard
      start={show(puzzle.start)}
      steps={puzzle.steps.map((s) => ({ answer: show(s.answer), choices: s.choices.map(show) }))}
      walker="bee"
      walkerName="The bee"
      home="flower"
      homeText="The bee is home!"
      onDone={onDone}
    />
  );
}
