import type { GameDef } from "../types";
import { Play } from "./Play";

/** Earth Day, Princess, Space, Unicorn, Witches and Abby Activities, 50 Mazes p47-p51 (tangled lines). */
export const game: GameDef = {
  id: "tangled-lines",
  title: "Tangled Lines",
  instruction: "The lines are all tangled! Follow the orange line down. Tap where it ends.",
  group: "puzzles",
  order: 92,
  icon: "yarn",
  Play,
};
