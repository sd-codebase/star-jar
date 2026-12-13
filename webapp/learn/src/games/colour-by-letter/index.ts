import type { GameDef } from "../types";
import { PlayLetters } from "../colour-by-number/Play";

/** Colour by Number with letters. From "Alphabet Activities.pdf" pages 38-40. */
export const game: GameDef = {
  id: "colour-by-letter",
  title: "Colour by Letter",
  instruction: "Pick a colour. Then tap every part with the same letter.",
  group: "letters",
  order: 80,
  icon: "crayon",
  Play: PlayLetters,
};
