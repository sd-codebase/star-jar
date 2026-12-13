import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "enough",
  title: "Enough?",
  instruction: "Is there one for each? Look at both rows. Tap Yes or No.",
  group: "numbers",
  order: 94,
  icon: "rabbit",
  Play,
};
