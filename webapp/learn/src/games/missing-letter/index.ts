import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "missing-letter",
  title: "Missing Letter",
  instruction: "A letter is missing. Which letter fills the gap? Tap it.",
  group: "letters",
  order: 30,
  icon: "pencil",
  Play,
};
