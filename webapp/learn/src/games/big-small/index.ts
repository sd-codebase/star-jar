import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "big-small",
  title: "Big and Small",
  instruction: "Drag each big letter to its small letter.",
  group: "letters",
  order: 40,
  icon: "big",
  Play,
};
