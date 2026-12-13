import type { GameDef } from "../types";
import { Play } from "./Play";

/** From the quiet book "My Family" page. */
export const game: GameDef = {
  id: "my-family",
  title: "My Family",
  instruction: "Drag each person to the spot with their name. Grandpa, Mum, Baby…",
  group: "words",
  order: 85,
  icon: "grandma",
  Play,
};
