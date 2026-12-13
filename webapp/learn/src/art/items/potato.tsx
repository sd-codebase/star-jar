import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "potato", label: "potato", category: "veg", color: "brown",
  Svg: () => (
    <>
      <path d="M14 46c4-18 26-28 46-24s30 18 28 34-18 30-40 28S10 64 14 46z" fill="#d6a46b" {...ol} />
      {[[30, 42], [50, 36], [66, 48], [40, 62], [60, 66], [26, 58]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#a16207" />
      ))}
      <ellipse cx="36" cy="34" rx="8" ry="4" fill="#fff" opacity=".4" transform="rotate(-20 36 34)" />
    </>
  ),
};
