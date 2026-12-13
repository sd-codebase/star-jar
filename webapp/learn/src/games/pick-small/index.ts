import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "pick-small",
  title: "Pick the Small Letter",
  instruction: "Look at the big letter. Tap its small letter.",
  group: "letters",
  order: 50,
  icon: "little",
  Play,
};
