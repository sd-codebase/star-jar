import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "letter-styles",
  title: "Same Letter, New Look",
  instruction: "A letter can look different. Find it in every look. Tap them all.",
  group: "letters",
  order: 65,
  icon: "palette",
  Play,
};
