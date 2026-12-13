import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "clock-match",
  title: "Clock Match",
  instruction: "Find the same time. The red hand is the hour. The blue hand is the minutes.",
  group: "maths",
  order: 80,
  icon: "clock",
  Play,
};
