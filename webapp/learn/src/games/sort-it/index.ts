import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { SORT_IT } from "../../data/sorts";

/** Sorting, Classroom Decorations, Earth Day Activities (recycling). */
export const game: GameDef = {
  id: "sort-it",
  title: "Sort It Out",
  instruction: "Put each thing in the right box. Food, toys, clothes and more.",
  group: "puzzles",
  order: 70,
  icon: "box",
  Play: makeSortPlay({
    sets: SORT_IT,
    bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4),
    per: (d) => (d <= 7 ? 2 : 3),
    done: "So tidy!",
  }),
};
