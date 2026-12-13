import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "rocket-countdown",
  title: "Rocket Countdown",
  instruction: "Count down! Tap the biggest number first, then the next one down. Then the rocket blasts off.",
  group: "numbers",
  order: 70,
  icon: "rocket",
  Play,
};
