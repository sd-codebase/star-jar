import type { ItemDef } from "../types";
import { Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "star", label: "star", category: "thing", color: "yellow",
  Svg: () => (
    <>
      <path d="M50 8l12 26 28 3-21 19 6 28-25-14-25 14 6-28L10 37l28-3z" fill="#facc15" {...ol} />
      <Eye x={42} y={46} r={4} />
      <Eye x={58} y={46} r={4} />
      <Smile x={50} y={56} w={10} />
    </>
  ),
};
