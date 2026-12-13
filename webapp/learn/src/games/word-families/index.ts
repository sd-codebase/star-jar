import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Word Families.pdf". */
export const game: GameDef = {
  id: "word-families",
  title: "Word Families",
  instruction: "Words that end the same are a family. Drag each picture into its family house.",
  group: "words",
  order: 80,
  icon: "house",
  Play,
};
