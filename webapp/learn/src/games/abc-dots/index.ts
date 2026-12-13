import type { GameDef } from "../types";
import { PlayLetters } from "../join-dots/Play";

/** Join the Dots with letters. From "Alphabet Activities.pdf" pages 35-37. */
export const game: GameDef = {
  id: "abc-dots",
  title: "ABC Dots",
  instruction: "Tap the dots in ABC order. A, B, C. What picture will it make?",
  group: "letters",
  order: 75,
  icon: "pencil",
  Play: PlayLetters,
};
