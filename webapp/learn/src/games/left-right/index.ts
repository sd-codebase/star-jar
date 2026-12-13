import type { GameDef } from "../types";
import { Play } from "./Play";

/** Preschool Assessment p1 (knows left and right), Train Activities. */
export const game: GameDef = {
  id: "left-right",
  title: "Left or Right?",
  instruction: "Which side is left? Which side is right? Tap the one the words ask for.",
  group: "puzzles",
  order: 86,
  icon: "hand",
  Play,
};
