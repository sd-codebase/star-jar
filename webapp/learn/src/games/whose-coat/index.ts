import { createElement } from "react";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import type { BinSet } from "../../shared/sortGame";
import { COATS } from "../../data/pairs";
import { CoatSwatch } from "./Coat";
import "./style.css";

const byAnimal = Object.fromEntries(COATS.map((c) => [c.animal, c]));
const bin = (animal: string) => ({ id: animal, label: `${animal} coat`, pic: animal === "frog" ? "leaf" : "box", items: [animal] });
// Easy: coats that look very different. Hard: all of them, so look-alikes can meet.
const EASY = ["tiger", "zebra", "ladybug", "giraffe", "cow", "pig", "frog"];
const SETS: BinSet[] = [
  { to: 5, bins: EASY.map(bin) },
  { from: 6, bins: COATS.map((c) => bin(c.animal)) },
];

/** 100 Bracelets p2-p5, p14, p20: animal faces on strips of their coats. */
export const game: GameDef = {
  id: "whose-coat",
  title: "Whose Coat?",
  instruction: "Stripes, spots or patches? Drag each animal onto its own coat.",
  group: "colours",
  order: 62,
  icon: "zebra",
  Play: makeSortPlay({
    sets: SETS,
    bins: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5),
    per: () => 1,
    rounds: 3,
    head: (b) => createElement(CoatSwatch, { coat: byAnimal[b.id] }),
    wrong: (t) => `That is not the ${t}'s coat. Look at the colours.`,
    done: "Everyone has a coat!",
    className: "wc",
  }),
};
