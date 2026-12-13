import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "colour-match",
  title: "Colour Match",
  instruction: "Drag each picture to the paint pot of the same colour.",
  group: "colours",
  order: 10,
  icon: "flower",
  Play,
};
