import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "find-the-way",
  title: "Find the Way",
  instruction: "Help your friend find the way. Drag with your finger along the path.",
  group: "puzzles",
  order: 10,
  icon: "bee",
  Play,
};
