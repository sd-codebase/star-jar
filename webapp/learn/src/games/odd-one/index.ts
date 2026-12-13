import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "odd-one",
  title: "Odd One Out",
  instruction: "One picture is different. Find it and tap it.",
  group: "puzzles",
  order: 75,
  icon: "find",
  Play,
};
