import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "strawberry", label: "strawberry", category: "fruit",
  Svg: () => (
    <>
      <path d="M50 30c-20-6-38 0-36 18 2 20 22 42 36 44 14-2 34-24 36-44 2-18-16-24-36-18z" fill="#ef4444" {...ol} />
      <path d="M30 26l8 10 12-12 12 12 8-10-6 12H36z" fill="#4ade80" {...ol} />
      <path d="M50 24V10" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      {[[34,48],[50,46],[66,48],[40,62],[58,62],[50,76],[28,58],[72,58]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.8" ry="3" fill="#fde047" />
      ))}
    </>
  ),
};
