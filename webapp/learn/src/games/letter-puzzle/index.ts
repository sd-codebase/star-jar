import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "letter-puzzle",
  title: "Letter Puzzle",
  instruction: "Drag each small letter to its big letter. Finish the puzzle!",
  group: "letters",
  order: 45,
  icon: "puzzle",
  Play,
};
