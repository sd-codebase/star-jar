import type { GameDef } from "../types";
import { Play } from "./Play";

/** Sizes p2-p19: big and small, tall and short, long and short, wide and narrow, full and empty. */
export const game: GameDef = {
  id: "size-words",
  title: "Size Words",
  instruction: "Read the words. Tap the big one, the long one, the full one!",
  group: "maths",
  order: 84,
  icon: "big",
  Play,
};
