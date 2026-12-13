import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "trace-letter",
  title: "Trace a Letter",
  instruction: "Put your finger on the green dot. Trace the letter.",
  group: "letters",
  order: 35,
  icon: "write",
  Play,
};
