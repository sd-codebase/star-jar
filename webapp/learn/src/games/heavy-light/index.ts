import type { GameDef } from "../types";
import { Play } from "./Play";

/** Measuring Things p22-p31, Sizes p14-p16, Science Activity Plans p9-p10 (balance the bears). */
export const game: GameDef = {
  id: "heavy-light",
  title: "Heavy or Light",
  instruction: "Which one is heavier? Tap it. Then watch the see-saw tip!",
  group: "maths",
  order: 98,
  icon: "elephant",
  Play,
};
