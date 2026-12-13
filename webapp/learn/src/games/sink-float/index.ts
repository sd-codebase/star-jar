import type { GameDef } from "../types";
import { Play } from "./Play";

/** Science p9-p10, Science Activity Plans p7 (does it sink or float?). */
export const game: GameDef = {
  id: "sink-float",
  title: "Sink or Float",
  instruction: "Will it float on top, or sink to the bottom? Tap your answer. Then watch!",
  group: "world",
  order: 24,
  icon: "duck",
  Play,
};
