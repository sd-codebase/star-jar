import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "join-dots",
  title: "Join the Dots",
  instruction: "Tap the dots in order. One, two, three. What picture will it make?",
  group: "puzzles",
  order: 20,
  icon: "star",
  Play,
};
