import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "letter-hunt",
  title: "Letter Hunt",
  instruction: "Find every letter that matches. Tap them all.",
  group: "letters",
  order: 60,
  icon: "find",
  Play,
};
