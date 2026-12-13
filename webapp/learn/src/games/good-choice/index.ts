import type { GameDef } from "../types";
import { Play } from "./Play";

/** Good or Bad p2-p21, Classroom Rules, Social Skills, Posters p25-p31, Earth Day Activities. */
export const game: GameDef = {
  id: "good-choice",
  title: "Good Choice?",
  instruction: "Look at the picture. Is it a good choice? Tap thumbs up or thumbs down.",
  group: "world",
  order: 38,
  icon: "thumb",
  Play,
};
