import type { GameDef } from "../types";
import { Play } from "./Play";

/** From "Opposites.pdf". */
export const game: GameDef = {
  id: "opposites",
  title: "Opposites",
  instruction: "Look at the top picture. Tap its opposite. Hot and cold. Big and small.",
  group: "words",
  order: 70,
  icon: "hot",
  Play,
};
