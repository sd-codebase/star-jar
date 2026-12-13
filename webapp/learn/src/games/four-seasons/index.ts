import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { SEASONS } from "../../data/sorts";

/** Calendar, Placemats, Posters, Four Seasons Activities, Weather. */
export const game: GameDef = {
  id: "four-seasons",
  title: "Four Seasons",
  instruction: "Spring, summer, autumn and winter. Drag each thing to its season.",
  group: "world",
  order: 16,
  icon: "maple-leaf",
  Play: makeSortPlay({
    sets: SEASONS,
    bins: (d) => (d <= 3 ? 2 : 4),
    per: (d) => (d <= 7 ? 2 : 3),
    wrong: (t, b) => `We see a ${t} in ${b.label.toLowerCase()}.`,
    done: "Lovely seasons!",
  }),
};
