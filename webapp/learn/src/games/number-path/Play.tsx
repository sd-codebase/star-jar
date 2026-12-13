import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { PathBoard } from "../abc-path/PathBoard";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  return (
    <PathBoard
      start={String(puzzle.start)}
      steps={puzzle.steps}
      walker="t-rex"
      walkerName="The dinosaur"
      home="palm-tree"
      homeText="The dinosaur is home!"
      onDone={onDone}
    />
  );
}
