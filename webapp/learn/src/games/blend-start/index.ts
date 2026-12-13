import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Beginning Blends.pdf". */
export const game: GameDef = {
  id: "blend-start",
  title: "Blend Start",
  instruction: "Look at the picture. Which letters start the word? Tap them.",
  group: "letters",
  order: 87,
  icon: "crab",
  Play,
};
