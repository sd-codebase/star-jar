import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "word-search",
  title: "Word Search",
  instruction: "Find the hidden words. Slide your finger across each word.",
  group: "words",
  order: 50,
  icon: "owl",
  Play,
};
