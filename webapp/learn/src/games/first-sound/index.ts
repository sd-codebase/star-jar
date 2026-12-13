import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "first-sound",
  title: "First Sound",
  instruction: "Look at the picture. What letter does it start with? Tap it.",
  group: "letters",
  order: 20,
  icon: "bee",
  Play,
};
