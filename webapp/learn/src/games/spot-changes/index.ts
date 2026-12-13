import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "spot-changes",
  title: "Spot the Changes",
  instruction: "Look at the two pictures. Some things are different. Tap them!",
  group: "puzzles",
  order: 30,
  icon: "ladybug",
  Play,
};
