import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "make-ten",
  title: "Make 10",
  instruction: "Find the numbers that make 10.",
  group: "maths",
  order: 36,
  icon: "star",
  Play,
};
