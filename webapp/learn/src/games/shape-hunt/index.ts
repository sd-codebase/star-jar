import { aThing } from "../../shared/words";
import { createElement } from "react";
import type { GameDef } from "../types";
import { makePickPlay } from "../../shared/pickGame";
import { HUNT_SHAPES, type HuntShape } from "../../data/hunts";
import { ShapeIcon } from "./ShapeIcon";

/** Circle the Shape p2-p41, Shapes p1-p8, Shape Activities p11-p29, Placemats p17. */
export const game: GameDef = {
  id: "shape-hunt",
  title: "Shape Hunt",
  instruction: "Shapes are all around us. Tap every thing with the same shape.",
  group: "colours",
  order: 66,
  icon: "pizza",
  Play: makePickPlay({
    scenes: (d) => HUNT_SHAPES.filter((s) => s.from <= d),
    ask: (s) => `Find a ${s.label}!`,
    head: (s) => createElement(ShapeIcon, { shape: s.id as HuntShape }),
    counts: (d) => (d <= 3 ? [3, 3] : d <= 7 ? [3, 6] : [3, 9]),
    cols: (n) => (n <= 6 ? 3 : n <= 9 ? 3 : 4),
    wrong: (t, s) => `${aThing(t, true)} is not ${aThing(s.label)}.`,
    done: "Shape spotter!",
  }),
};
