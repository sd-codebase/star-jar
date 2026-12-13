import type { GameDef } from "../types";
import { Play } from "./Play";

/** Teacher's Planner p53-p54 (wash your hands), Posters p24 and p26 (good habits), Science Activity Plans p4 (a seed grows). */
export const game: GameDef = {
  id: "first-next-last",
  title: "First, Next, Last",
  instruction: "What happens first? Then what? Tap the pictures in order.",
  group: "world",
  order: 34,
  icon: "seedling",
  Play,
};
