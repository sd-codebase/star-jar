import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Learn to Write.pdf". Practice for writing: lines, curves, zigzags. */
export const game: GameDef = {
  id: "trace-path",
  title: "Trace the Path",
  instruction: "Put your finger on the green dot. Follow the path to the end.",
  group: "puzzles",
  order: 40,
  icon: "footprints",
  Play,
};
