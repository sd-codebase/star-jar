import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "trace-number",
  title: "Trace a Number",
  instruction: "Put your finger on the green dot. Trace the number.",
  group: "numbers",
  order: 25,
  icon: "pencil",
  Play,
};
