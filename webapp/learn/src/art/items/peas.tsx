import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "peas", label: "peas", category: "veg", color: "green",
  Svg: () => (
    <>
      <path d="M10 62C20 34 60 20 90 30 82 58 42 78 10 62z" fill="#16a34a" {...ol} />
      {[[30, 54], [46, 46], [62, 40], [76, 36]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#86efac" {...ol} strokeWidth={2} />
          <circle cx={x - 3} cy={y - 3} r="2.5" fill="#fff" opacity=".6" />
        </g>
      ))}
      <path d="M10 62c30 10 64 0 80-32" fill="none" stroke="#14532d" strokeWidth="3" strokeLinecap="round" />
      <path d="M90 30c2-6 6-10 4-16" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};
