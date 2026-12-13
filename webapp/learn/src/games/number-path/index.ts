import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "number-path",
  title: "Number Path",
  instruction: "Help the dinosaur get home. Tap the number that comes next.",
  group: "numbers",
  order: 12,
  icon: "dinosaur",
  Play,
};
