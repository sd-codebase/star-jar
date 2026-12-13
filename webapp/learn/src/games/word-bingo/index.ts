import type { GameDef } from "../types";
import { Play } from "./Play";

/** Full House with sight words instead of numbers. From "Sight Words.pdf". */
export const game: GameDef = {
  id: "word-bingo",
  title: "Word Bingo",
  instruction: "Play with your family! A grown-up calls a word. Find it on your card. Fill your card to win!",
  group: "words",
  order: 60,
  icon: "bell",
  Play,
};
