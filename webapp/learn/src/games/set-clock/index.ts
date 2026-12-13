import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "set-clock",
  title: "Set the Clock",
  instruction: "Drag the hands to show the time. Then tap the tick.",
  group: "maths",
  order: 85,
  icon: "watch",
  Play,
};
