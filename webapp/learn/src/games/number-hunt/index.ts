import type { GameDef } from "../types";
import { PlayNumbers } from "../letter-hunt/Play";

export const game: GameDef = {
  id: "number-hunt",
  title: "Number Hunt",
  instruction: "Find every number that matches. Tap them all.",
  group: "numbers",
  order: 15,
  icon: "find",
  Play: PlayNumbers,
};
