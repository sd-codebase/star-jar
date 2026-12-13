import type { GameDef } from "../types";
import { Play } from "./Play";

/** The 19 e-books: fairy tales and fables, retold in our own short words. */
export const game: GameDef = {
  id: "story-order",
  title: "Story Order",
  instruction: "Look at the story. Then the pictures mix up. Tap them in the right order.",
  group: "words",
  order: 90,
  icon: "book",
  Play,
};
