import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "ten-frames",
  title: "Ten Frames",
  instruction: "A ten frame has ten boxes. Count the dots and tap the number. Or tap the boxes to put in dots.",
  group: "numbers",
  order: 35,
  icon: "egg",
  Play,
};
