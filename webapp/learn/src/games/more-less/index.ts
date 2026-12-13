import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "more-less",
  title: "More or Less",
  instruction: "Count both sides. Then tap the answer.",
  group: "numbers",
  order: 90,
  icon: "apple",
  Play,
};
