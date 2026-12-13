import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "starts-with",
  title: "Starts With",
  instruction: "Look at the letter. Tap every picture that starts with it.",
  group: "letters",
  order: 25,
  icon: "astronaut",
  Play,
};
