import type { GameDef } from "../types";
import { Play } from "./Play";

/** Cut and Glue p3-p27, Cut and Paste p16-p21, Scissor and Abby Activities (build a picture from shapes). */
export const game: GameDef = {
  id: "shape-builder",
  title: "Shape Builder",
  instruction: "Build a picture with shapes! Drag each shape onto its dashed outline.",
  group: "colours",
  order: 70,
  icon: "house",
  Play,
};
