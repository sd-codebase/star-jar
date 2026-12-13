import type { GameDef } from "../types";
import { Play } from "./Play";

/** Sudoku p3-p26, Transportation and Abby Activities (picture sudoku). */
export const game: GameDef = {
  id: "picture-sudoku",
  title: "Picture Sudoku",
  instruction: "Each row and each column has one of each picture. Tap a gap. Then tap the picture that goes there.",
  group: "puzzles",
  order: 94,
  icon: "abacus",
  Play,
};
