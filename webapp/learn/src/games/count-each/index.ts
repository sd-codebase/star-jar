import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "count-each",
  title: "Count Each Kind",
  instruction: "Look at all the pictures. Count each kind. Tap a picture to tick it.",
  group: "numbers",
  order: 40,
  icon: "grapes",
  Play,
};
