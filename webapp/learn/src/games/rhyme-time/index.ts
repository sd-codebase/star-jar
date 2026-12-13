import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Rhyming Words.pdf" and "Word Families.pdf". */
export const game: GameDef = {
  id: "rhyme-time",
  title: "Rhyme Time",
  instruction: "Look at the word. Tap the word that rhymes. Cat and hat end the same way.",
  group: "words",
  order: 75,
  icon: "hat",
  Play,
};
