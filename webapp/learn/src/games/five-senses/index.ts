import type { GameDef } from "../types";
import { Play } from "./Play";

/** From the quiet book "Senses" page. */
export const game: GameDef = {
  id: "five-senses",
  title: "Five Senses",
  instruction: "We see with eyes and hear with ears. Drag each thing to the right sense.",
  group: "world",
  order: 50,
  icon: "eye",
  Play,
};
