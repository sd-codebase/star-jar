import { createElement } from "react";
import type { GameDef } from "../types";
import { makeSortPlay } from "../../shared/sortGame";
import { LETTER_NUMBER } from "../../data/sorts";
import "./style.css";

/** Foldable Boxes: cubes with letters and numbers on the sides. */
export const game: GameDef = {
  id: "letter-number",
  title: "Letter or Number?",
  instruction: "Is it a letter or a number? Drag it to ABC or 123.",
  group: "letters",
  order: 95,
  icon: "number",
  Play: makeSortPlay({
    sets: LETTER_NUMBER,
    bins: () => 2,
    per: (d) => (d <= 3 ? 3 : d <= 7 ? 4 : 5),
    view: (id) => createElement("span", { className: "ln-tile" }, id),
    label: (id) => id,
    wrong: (t, b) => `${t} is a ${b.id === "abc" ? "letter" : "number"}.`,
    done: "Letters and numbers sorted!",
  }),
};
