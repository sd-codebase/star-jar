import type { GameDef } from "../types";
import { Play } from "./Play";

/** Cut and Paste p22-p25, Puzzles and Mazes p2-p14, Train, Under the Sea and Witches Activities (jigsaws). */
export const game: GameDef = {
  id: "picture-puzzle",
  title: "Picture Puzzle",
  instruction: "The picture is in pieces. Drag each piece to the right place in the frame.",
  group: "puzzles",
  order: 90,
  icon: "puzzle",
  Play,
};
