import type { GameDef } from "../types";
import { Play } from "./Play";

/** Feelings p2-p21, Posters p17 (emotions chart), Witches and Scissor Activities (feeling faces). */
export const game: GameDef = {
  id: "feelings",
  title: "Feelings",
  instruction: "Look at the face. How does it feel? Tap the word.",
  group: "world",
  order: 32,
  icon: "happy",
  Play,
};
