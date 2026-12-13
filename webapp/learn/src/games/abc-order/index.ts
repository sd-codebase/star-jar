import type { GameDef } from "../types";
import { Play } from "./Play";

/** Father's Day p15 (write words in ABC order), Witches and Wizards Activities (ABC order). */
export const game: GameDef = {
  id: "abc-order",
  title: "ABC Word Order",
  instruction: "Look at the first letter of each word. Tap the words in ABC order.",
  group: "letters",
  order: 97,
  icon: "word",
  Play,
};
