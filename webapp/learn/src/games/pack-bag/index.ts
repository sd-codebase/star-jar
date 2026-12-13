import type { GameDef } from "../types";
import { makePickPlay } from "../../shared/pickGame";
import { TRIPS } from "../../data/world";

/** Mother's Day p17 (find the right things), Teacher's Planner p63 (school bag). */
export const game: GameDef = {
  id: "pack-bag",
  title: "Pack the Bag",
  instruction: "Where are we going? Tap only the things we need there.",
  group: "puzzles",
  order: 72,
  icon: "backpack",
  Play: makePickPlay({
    scenes: TRIPS,
    ask: (s) => `Going to: ${s.label}`,
    wrong: (t, s) => `We do not need a ${t} for ${s.label.toLowerCase()}.`,
    done: "All packed!",
  }),
};
