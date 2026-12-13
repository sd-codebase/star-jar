import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "colour-by-number",
  title: "Colour by Number",
  instruction: "Pick a colour. Then tap every part with the same number.",
  group: "colours",
  order: 20,
  icon: "balloon",
  Play,
};
