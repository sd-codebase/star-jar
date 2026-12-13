import type { FC } from "react";
import type { ColorName } from "../data/colors";

export type Category = "animal" | "sea" | "bug" | "fruit" | "veg" | "food" | "thing" | "vehicle" | "nature";

/**
 * One picture. The Svg draws inside a 0 0 100 100 box.
 * It returns SVG shapes only (no <svg> tag). The <Art> component wraps it.
 */
export type ItemDef = {
  id: string;
  /** The word a child learns. Lower case. Used by the word games. */
  label: string;
  category: Category;
  /** The main colour. Used by the colour games. Leave out if it has no one main colour. */
  color?: ColorName;
  Svg: FC;
};
