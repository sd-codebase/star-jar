import type { GameDef } from "../types";
import { Play } from "./Play";

/** Measuring Things p2-p11 (measure with a ruler). */
export const game: GameDef = {
  id: "how-long",
  title: "How Long?",
  instruction: "Look at the ruler. Where does it start and stop? Tap how long it is.",
  group: "maths",
  order: 99,
  icon: "ruler",
  Play,
};
