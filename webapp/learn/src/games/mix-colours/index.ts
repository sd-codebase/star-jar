import type { GameDef } from "../types";
import { Play } from "./Play";

/** Science Activity Plans p3 (colour mixing spinner). */
export const game: GameDef = {
  id: "mix-colours",
  title: "Mix the Colours",
  instruction: "Mix two paints. What new colour do they make? Tap it.",
  group: "colours",
  order: 60,
  icon: "palette",
  Play,
};
