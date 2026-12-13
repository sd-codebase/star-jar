import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "neighbours",
  title: "Number Neighbours",
  instruction: "Which number is missing? It comes before, between or after.",
  group: "numbers",
  order: 13,
  icon: "house",
  Play,
};
