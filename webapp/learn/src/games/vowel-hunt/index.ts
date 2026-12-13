import type { GameDef } from "../types";
import { PlayVowels } from "../letter-hunt/Play";

export const game: GameDef = {
  id: "vowel-hunt",
  title: "Vowel Hunt",
  instruction: "a, e, i, o and u are vowels. Find every vowel and tap it.",
  group: "letters",
  order: 85,
  icon: "umbrella",
  Play: PlayVowels,
};
