import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "board-race",
  title: "Board Race",
  instruction: "Play with a grown-up! Take turns. Roll the dice and move. Ladders take you up. Slides take you down.",
  group: "play",
  order: 10,
  icon: "frog",
  Play,
};
