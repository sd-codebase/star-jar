import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "crocodile",
  title: "Hungry Crocodile",
  instruction: "The crocodile eats the bigger number. Tap the right mouth.",
  group: "numbers",
  order: 92,
  icon: "crocodile",
  Play,
};
