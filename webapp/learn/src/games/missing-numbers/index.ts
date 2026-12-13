import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "missing-numbers",
  title: "Missing Numbers",
  instruction: "Some numbers are missing. Put each number in its box.",
  group: "numbers",
  order: 10,
  icon: "clock",
  Play,
};
