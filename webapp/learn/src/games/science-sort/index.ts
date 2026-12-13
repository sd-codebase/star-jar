import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { SCIENCE_SORT } from "../../data/world";

const WHY: Record<string, string> = {
  alive: "is alive",
  not: "is not alive",
  melts: "melts in the sun",
  stays: "does not melt",
  soaks: "soaks up water",
  dry: "stays dry",
};

/** Science (living things), Science Activity Plans (melt in the sun, soak up water). */
export const game: GameDef = {
  id: "science-sort",
  title: "Science Sort",
  instruction: "Is it alive? Will it melt? Does it soak up water? Drag it to the right box.",
  group: "world",
  order: 26,
  icon: "microscope",
  Play: makeSortPlay({
    sets: SCIENCE_SORT,
    bins: () => 2,
    per: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4),
    wrong: (t, b) => `The ${t} ${WHY[b.id]}.`,
    done: "Great science!",
  }),
};
