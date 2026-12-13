import type { GameDef } from "../types";
import { Play } from "./Play";

/** Positions p2-p22: in, on, under, next to, behind, in front of, above. */
export const game: GameDef = {
  id: "where-is",
  title: "Where Is It?",
  instruction: "Look at the picture. Where is the animal? Tap the right word.",
  group: "puzzles",
  order: 82,
  icon: "box",
  Play,
};
