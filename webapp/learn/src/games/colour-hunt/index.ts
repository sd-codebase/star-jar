import { createElement } from "react";
import type { GameDef } from "../types";
import { makePickPlay } from "../../shared/pickGame";
import { HUNT_COLOURS } from "../../data/hunts";
import "./style.css";

const hex = Object.fromEntries(HUNT_COLOURS.map((c) => [c.id, c.hex]));

/** Circle the Color p2-p51, Colors p20-p29 (colour posters). */
export const game: GameDef = {
  id: "colour-hunt",
  title: "Colour Hunt",
  instruction: "Look at the colour. Tap every thing that is that colour.",
  group: "colours",
  order: 64,
  icon: "rainbow",
  Play: makePickPlay({
    scenes: (d) => HUNT_COLOURS.filter((c) => c.from <= d),
    ask: (s) => `Find ${s.label}!`,
    head: (s) => createElement("span", { className: "ch-blob", style: { background: hex[s.id] }, "aria-hidden": true }),
    counts: (d) => (d <= 3 ? [3, 3] : d <= 7 ? [4, 5] : [5, 7]),
    cols: (n) => (n <= 6 ? 3 : n <= 9 ? 3 : 4),
    wrong: (t, s) => `The ${t} is not ${s.label}.`,
    done: "Colour hunter!",
  }),
};
