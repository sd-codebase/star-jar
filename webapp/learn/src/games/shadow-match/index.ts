import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "shadow-match",
  title: "Shadow Match",
  instruction: "Drag each picture to its shadow.",
  group: "colours",
  order: 30,
  icon: "cat",
  Play,
};
