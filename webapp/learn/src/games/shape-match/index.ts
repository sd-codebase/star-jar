import type { GameDef } from "../types";
import { Play } from "./Play";

/** From the quiet book "Shapes" page. */
export const game: GameDef = {
  id: "shape-match",
  title: "Shape Match",
  instruction: "Drag each shape onto its outline. A star goes on the star.",
  group: "colours",
  order: 35,
  icon: "triangle",
  Play,
};
