import type { GameDef } from "../types";
import { Play } from "./Play";

/** I Spy pages in Weather, Dinosaur and Earth Day Activities (find each thing in a busy picture). */
export const game: GameDef = {
  id: "i-spy",
  title: "I Spy",
  instruction: "Look at the list. Find each thing in the big picture and tap it.",
  group: "puzzles",
  order: 80,
  icon: "find",
  Play,
};
