import { aThing } from "../../shared/words";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { LAND_SEA_AIR } from "../../data/sorts";

const WAY: Record<string, string> = { land: "on land", water: "on water", air: "in the air" };

/** Classroom Decorations, Transportation Activities, Finger Puppets. */
export const game: GameDef = {
  id: "land-sea-air",
  title: "Land, Sea or Air",
  instruction: "Where does it go? On land, on water, or in the air? Drag it there.",
  group: "world",
  order: 14,
  icon: "helicopter",
  Play: makeSortPlay({
    sets: LAND_SEA_AIR,
    bins: (d) => (d <= 3 ? 2 : 3),
    per: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4),
    wrong: (t, b) => `${aThing(t, true)} goes ${WAY[b.id]}.`,
    done: "Off they go!",
  }),
};
