import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "pattern-train",
  title: "Pattern Train",
  instruction: "Look at the pattern on the train. What goes in the empty car?",
  group: "puzzles",
  order: 70,
  icon: "train",
  Play,
};
