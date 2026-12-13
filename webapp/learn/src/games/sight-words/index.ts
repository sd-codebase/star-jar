import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "sight-words",
  title: "Sight Words",
  instruction: "Look at the picture. Tap the word that goes with it.",
  group: "words",
  order: 20,
  icon: "look",
  Play,
};
