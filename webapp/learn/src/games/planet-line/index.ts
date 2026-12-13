import type { GameDef } from "../types";
import { Play } from "./Play";

/** Placemats p30-p31 (the solar system), Space Activities. */
export const game: GameDef = {
  id: "planet-line",
  title: "Planet Line-up",
  instruction: "Line up the planets. Start with the one next to the Sun. Tap them in order.",
  group: "world",
  order: 36,
  icon: "planet",
  Play,
};
