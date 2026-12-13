import type { GameDef } from "../types";
import { Play } from "./Play";

/** A look-and-remember game. From the Abby the Pup Activities book, made with our own pictures. */
export const game: GameDef = {
  id: "what-did-you-see",
  title: "What Did You See?",
  instruction: "Look at the pictures. Remember them! They will hide. Then tap the one you saw.",
  group: "puzzles",
  order: 88,
  icon: "look",
  Play,
};
