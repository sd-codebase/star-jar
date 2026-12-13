import type { GameDef } from "../types";
import { Play } from "./Play";

/** From the quiet book "Dress Up" page. Free play: any clothes are fine. */
export const game: GameDef = {
  id: "dress-up",
  title: "Dress Up",
  instruction: "Drag clothes onto the children. Tap a piece to take it off. Tap Done when they are dressed.",
  group: "play",
  order: 40,
  icon: "dress",
  Play,
};
