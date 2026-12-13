import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "abc-gaps",
  title: "ABC Gaps",
  instruction: "Some letters are missing. Drag each letter to its empty box.",
  group: "letters",
  order: 10,
  icon: "book",
  Play,
};
