import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "colour-letter",
  title: "Colour the Letter",
  instruction: "Pick a paint. Tap a part of the letter to colour it. A dot shows the colour to use.",
  group: "letters",
  order: 70,
  icon: "rainbow",
  Play,
};
