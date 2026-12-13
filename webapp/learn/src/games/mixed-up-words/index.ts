import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "mixed-up-words",
  title: "Mixed-up Words",
  instruction: "The letters are mixed up. Tap them in the right order to spell the word.",
  group: "words",
  order: 40,
  icon: "duck",
  Play,
};
