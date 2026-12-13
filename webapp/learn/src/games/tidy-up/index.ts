import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { TIDY_UP } from "../../data/sorts";

/** Center Signs: the corners of a classroom. */
export const game: GameDef = {
  id: "tidy-up",
  title: "Tidy Up Time",
  instruction: "Time to tidy up! Drag each thing to its corner.",
  group: "world",
  order: 20,
  icon: "teddy",
  Play: makeSortPlay({
    sets: TIDY_UP,
    bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4),
    per: (d) => (d <= 7 ? 2 : 3),
    wrong: (t, b) => `The ${t} goes in the ${b.label.toLowerCase()} corner.`,
    done: "All tidy!",
  }),
};
