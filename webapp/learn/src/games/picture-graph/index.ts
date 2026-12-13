import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "picture-graph",
  title: "Picture Graph",
  instruction: "Count each kind. Make a bar for each one. Tap a box, or tap the picture to add one.",
  group: "maths",
  order: 45,
  icon: "bar-chart",
  Play,
};
