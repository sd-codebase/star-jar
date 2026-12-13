import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "word-pairs",
  title: "Word Pairs",
  instruction: "Turn over two cards. Find the word and its pair. Find all the pairs!",
  group: "words",
  order: 30,
  icon: "word-pairs",
  Play,
};
