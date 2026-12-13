import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { DAY_NIGHT } from "../../data/sorts";

/** 100 Bracelets (day and night strips), Science Activity Plans (day or night hoops). */
export const game: GameDef = {
  id: "day-night",
  title: "Day or Night?",
  instruction: "Do we see it in the day or at night? Drag it to the right side.",
  group: "world",
  order: 18,
  icon: "moon",
  Play: makeSortPlay({
    sets: DAY_NIGHT,
    bins: () => 3,
    per: (d) => (d <= 3 ? 2 : d <= 7 ? 4 : 3),
    wrong: (t, b) => (b.id === "both" ? `We use a ${t} in the day and at night.` : b.id === "day" ? `That one is for the day.` : `That one is for the night.`),
    done: "Day and night, all done!",
  }),
};
