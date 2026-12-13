import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "picture-crossword",
  title: "Picture Crossword",
  instruction: "Each picture is a clue. Tap a box. Then tap the letters to spell the word.",
  group: "words",
  order: 60,
  icon: "kite",
  Play,
};
