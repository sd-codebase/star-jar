import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "size-order",
  title: "Small to Big",
  instruction: "Look at the sizes. Tap the small one first, then the bigger ones.",
  group: "maths",
  order: 76,
  icon: "elephant",
  Play,
};
