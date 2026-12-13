import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "number-names",
  title: "Number Names",
  instruction: "Look at the number. Tap its name. Later, read the name and tap the number.",
  group: "numbers",
  order: 65,
  icon: "book",
  Play,
};
