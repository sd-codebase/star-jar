import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "count-tap",
  title: "Count and Tap",
  instruction: "How many can you see? Count them. Then tap the number.",
  group: "numbers",
  order: 30,
  icon: "apple",
  Play,
};
