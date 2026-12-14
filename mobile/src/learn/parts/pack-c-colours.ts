import type { ColorName } from "@learn/data/colors";

/**
 * Colour Match, odd seeds: the drawn pictures of the web's art/items that have a main colour, in file
 * name order (what itemsWithColor() gives there; the app cannot run its import.meta.glob).
 * The order decides the puzzle: keep it when a colour is added or changed in art/items.
 */
const LIST: Partial<Record<ColorName, string>> = {
  red: "ant apple ball car cherry crab drum ladybug tomato train",
  orange: "carrot cat fish fox lion orange pumpkin tiger",
  yellow: "banana bee bell bus corn duck giraffe key lemon moon pencil star sun",
  green: "broccoli cup frog leaf pear peas snake tree truck turtle",
  blue: "balloon bird book hat whale",
  purple: "bag butterfly eggplant grapes octopus",
  pink: "cake flower pig starfish",
  brown: "bear box dog horse monkey owl potato",
};

export const DRAWN_THINGS: { id: string; color: ColorName }[] = Object.entries(LIST)
  .flatMap(([color, ids]) => ids.split(" ").map((id) => ({ id, color: color as ColorName })))
  .sort((a, b) => (a.id < b.id ? -1 : 1));
