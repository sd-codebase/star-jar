import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "take-tap",
  title: "Take Away Tap",
  instruction: "Tap pictures to cross them out. Then count what is left.",
  group: "maths",
  order: 55,
  icon: "cookie",
  Play,
};
