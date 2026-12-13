import type { GameDef } from "../types";
import { Play } from "./Play";

/** From the quiet book "Numbers" page. */
export const game: GameDef = {
  id: "number-cards",
  title: "Number Cards",
  instruction: "Count the things in each spot. Drag the number card to the spot with that many.",
  group: "numbers",
  order: 60,
  icon: "number",
  Play,
};
