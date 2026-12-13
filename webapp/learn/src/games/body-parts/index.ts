import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "body-parts",
  title: "Body Parts",
  instruction: "Drag each word to the right part of the picture.",
  group: "world",
  order: 40,
  icon: "dog",
  Play,
};
