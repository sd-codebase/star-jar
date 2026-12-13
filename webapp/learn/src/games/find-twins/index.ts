import type { GameDef } from "../types";
import { Play } from "./Play";
import "../../shared/pick-game.css";

/** Circle 2 Matching Pictures p2-p26, Four Seasons, Princess and Abby Activities (find the twins). */
export const game: GameDef = {
  id: "find-twins",
  title: "Find the Twins",
  instruction: "Two pictures are just the same. Find them and tap both.",
  group: "puzzles",
  order: 78,
  icon: "look",
  Play,
};
