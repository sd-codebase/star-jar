import type { GameDef } from "../types";
import { Play } from "./Play";

/** Calendar p1-p2, Placemats p38-p39, Posters p9-p10, Teacher's Planner calendars. */
export const game: GameDef = {
  id: "days-months",
  title: "Days and Months",
  instruction: "Put the days of the week in order. Later, the months too. Tap the one that comes next.",
  group: "maths",
  order: 96,
  icon: "calendar",
  Play,
};
