import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Vowels.pdf" and "CVC Words.pdf". */
export const game: GameDef = {
  id: "vowel-gap",
  title: "Vowel Gap",
  instruction: "A vowel is missing. Look at the picture. Tap a, e, i, o or u to fill the gap.",
  group: "letters",
  order: 86,
  icon: "fox",
  Play,
};
