import { createElement } from "react";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { HALF_PICS } from "../../data/pairs";
import { PICS } from "../../data/pics";
import { Half } from "./Half";
import "./style.css";

// Each box shows the left half. The thing to drag is the right half, with "r:" in front of its id.
const SETS = [{ bins: HALF_PICS.map((id) => ({ id, label: PICS[id].label, pic: id, items: [`r:${id}`] })) }];

/** Matching Worksheets p26-p27, Four Seasons, Transportation, Animal and Dinosaur Activities. */
export const game: GameDef = {
  id: "other-half",
  title: "Other Half",
  instruction: "Each picture is cut in half. Drag the other half to finish it.",
  group: "puzzles",
  order: 76,
  icon: "puzzle",
  Play: makeSortPlay({
    sets: SETS,
    bins: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5),
    per: () => 1,
    rounds: 3,
    view: (id) => createElement(Half, { id: id.slice(2), side: "right", size: 96 }),
    label: (id) => `half of a ${PICS[id.slice(2)].label}`,
    head: (b) => createElement(Half, { id: b.id, side: "left", size: 96 }),
    wrong: (_t, b) => `That half goes with the ${b.label}.`,
    done: "All whole again!",
    className: "oh",
  }),
};
