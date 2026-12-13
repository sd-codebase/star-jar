import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "snakes-ladders",
  title: "Snakes and Ladders",
  instruction: "Snakes and ladders! Two to four players. Take turns to roll the dice. Ladders take you up. Snakes take you down. Roll a six to go again!",
  group: "play",
  order: 20,
  icon: "snake",
  Play,
};
