import { aThing } from "../../shared/words";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { ANIMAL_HOMES } from "../../data/sorts";

const WHERE: Record<string, string> = { farm: "on the farm", wild: "in the wild", sea: "in the sea", ice: "on the ice" };

/** Animal Flashcards, Animal Decorations, Placemats, Posters, Finger Puppets. */
export const game: GameDef = {
  id: "animal-homes",
  title: "Animal Homes",
  instruction: "Where does each animal live? Drag it to its home.",
  group: "world",
  order: 10,
  icon: "cow",
  Play: makeSortPlay({
    sets: ANIMAL_HOMES,
    bins: (d) => (d <= 3 ? 2 : d <= 7 ? 3 : 4),
    per: (d) => (d <= 3 ? 2 : 3),
    wrong: (t, b) => (WHERE[b.id] ? `${aThing(t, true)} lives ${WHERE[b.id]}.` : `${aThing(t, true)} can ${b.label.toLowerCase()}.`),
    done: "Every animal is home!",
  }),
};
