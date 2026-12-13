import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "rain", label: "rain", category: "nature",
  Svg: () => (
    <>
      <path d="M22 54c-12 0-14-16-4-20-2-12 12-20 22-12 4-12 24-14 30-2 12-2 20 8 16 18 8 4 4 16-4 16z" fill="#a1a1aa" {...ol} />
      {[[26, 66], [46, 70], [66, 66], [36, 84], [58, 86]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y}c-4 6-4 10 0 10s4-4 0-10z`} fill="#3b82f6" {...ol} strokeWidth={2} />
      ))}
    </>
  ),
};
