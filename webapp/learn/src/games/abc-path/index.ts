import type { GameDef } from "../types";
import { Play } from "./Play";

export const game: GameDef = {
  id: "abc-path",
  title: "ABC Path",
  instruction: "Help the bee get to the flower. Tap the letter that comes next.",
  group: "letters",
  order: 15,
  icon: "footprints",
  Play,
};
