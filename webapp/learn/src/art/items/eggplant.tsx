import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "eggplant", label: "eggplant", category: "veg", color: "purple",
  Svg: () => (
    <>
      <path d="M62 30c18 10 22 34 10 50-12 16-38 16-50 4-10-10-8-24 4-30 12-6 14-18 22-24 4-2 10-2 14 0z" fill="#7e22ce" {...ol} />
      <path d="M52 30c4-10 14-12 22-6-2 8-12 12-22 6z" fill="#4ade80" {...ol} />
      <path d="M66 26c4-8 4-14 10-18" fill="none" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="38" cy="66" rx="5" ry="12" fill="#fff" opacity=".35" transform="rotate(50 38 66)" />
    </>
  ),
};
