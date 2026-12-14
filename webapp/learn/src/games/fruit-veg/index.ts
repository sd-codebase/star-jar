import { aThing } from "../../shared/words";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { FRUIT_VEG } from "../../data/sorts";

const KIND: Record<string, string> = { fruit: "a fruit", veg: "a vegetable", flower: "a flower", tree: "a tree" };

/** Plant Flashcards, Placemats, Posters. */
export const game: GameDef = {
  id: "fruit-veg",
  title: "Fruit or Veg?",
  instruction: "Is it a fruit or a vegetable? Drag it to the right box.",
  group: "world",
  order: 12,
  icon: "strawberry",
  Play: makeSortPlay({
    sets: FRUIT_VEG,
    bins: (d) => (d <= 7 ? 2 : 4),
    per: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 3),
    wrong: (t, b) => (t.toLowerCase() === "grapes" ? "Grapes are fruit." : `${aThing(t, true)} is ${KIND[b.id]}.`),
    done: "Yum! All sorted!",
  }),
};
