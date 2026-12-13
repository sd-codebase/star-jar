import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { JOBS } from "../../data/pairs";

/** People at Work, Finger Puppets p11-p12, Matching Worksheets p34-p35. */
export const game: GameDef = {
  id: "job-match",
  title: "Who Does This Job?",
  instruction: "Each worker needs a tool. Drag each tool to the person who uses it.",
  group: "world",
  order: 30,
  icon: "firefighter",
  Play: makeSortPlay({
    sets: JOBS,
    bins: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5),
    per: () => 1,
    rounds: 3,
    wrong: (t, b) => `The ${b.label} uses the ${t}.`,
    done: "Great helpers!",
  }),
};
