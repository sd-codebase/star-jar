import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "domino-dots",
  title: "Domino Dots",
  instruction: "Add dots to the empty side. Make the number on top. Then tap the tick.",
  group: "numbers",
  order: 20,
  icon: "ball",
  Play,
};
