import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { GO_TOGETHER } from "../../data/pairs";

/** Things That Go Together, Matching Worksheets p30-p36, Puzzles and Mazes p25-p29. */
export const game: GameDef = {
  id: "go-together",
  title: "Go Together",
  instruction: "Some things go together, like a sock and a shoe. Drag each one to its partner.",
  group: "puzzles",
  order: 74,
  icon: "sock",
  Play: makeSortPlay({
    sets: GO_TOGETHER,
    bins: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5),
    per: () => 1,
    rounds: 3,
    wrong: (t, b) => `The ${t} goes with the ${b.label}.`,
    done: "Perfect pairs!",
  }),
};
