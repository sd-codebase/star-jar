import type { GameDef } from "../types";
import { PlayThemes } from "../word-search/Play";

/** Word Search with themes from "Word Search.pdf": Fruits, Space, Farm Animals… */
export const game: GameDef = {
  id: "theme-search",
  title: "Theme Word Search",
  instruction: "All the words are about one thing. Find them. Slide your finger across each word.",
  group: "words",
  order: 55,
  icon: "rocket",
  Play: PlayThemes,
};
