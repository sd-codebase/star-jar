import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "abc-cards",
  title: "ABC Cards",
  instruction: "Look at each letter card. Tap the picture to see more. Tap the arrow for the next card.",
  group: "letters",
  order: 5,
  icon: "word",
  Play,
};
