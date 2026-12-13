import type { GameDef } from "../types";
import { Play } from "./Play";

/** The e-books: fairy tales and fables. Who says each line? */
export const game: GameDef = {
  id: "who-said",
  title: "Who Said It?",
  instruction: "Read the words in the bubble. Which story friend said it? Tap them.",
  group: "words",
  order: 92,
  icon: "wolf",
  Play,
};
