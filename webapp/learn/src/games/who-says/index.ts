import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "who-says",
  title: "Who Says That?",
  instruction: "Who makes this sound? Tap the animal.",
  group: "words",
  order: 10,
  icon: "rooster",
  Play,
};
