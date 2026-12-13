import type { GameDef } from "../types";
import { Play } from "./Play";

/** Shapes p11-p12 (count the sides and corners). */
export const game: GameDef = {
  id: "how-many-sides",
  title: "How Many Sides?",
  instruction: "Tap each corner of the shape to count. Then tap how many sides it has.",
  group: "colours",
  order: 68,
  icon: "triangle",
  Play,
};
