import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "add-take",
  title: "Add and Take Away",
  instruction: "Look at the pictures. Add them, or take some away. Tap the answer.",
  group: "maths",
  order: 50,
  icon: "cherry",
  Play,
};
