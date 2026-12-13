import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "full-house",
  title: "Full House",
  instruction: "Full House! Up to twelve players. Look at each number called. Mark it on your ticket. Get a line, or fill your whole ticket!",
  group: "play",
  order: 30,
  icon: "bell",
  Play,
};
