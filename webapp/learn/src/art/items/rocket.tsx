import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "rocket", label: "rocket", category: "vehicle",
  Svg: () => (
    <>
      <path d="M40 76c-2 10 4 18 10 22 6-4 12-12 10-22z" fill="#fb923c" {...ol} />
      <path d="M44 78c0 6 2 10 6 14 4-4 6-8 6-14z" fill="#facc15" />
      <path d="M34 56L18 72l2 10 16-10zM66 56l16 16-2 10-16-10z" fill="#ef4444" {...ol} />
      <path d="M50 4c16 12 20 34 16 72H34c-4-38 0-60 16-72z" fill="#e5e7eb" {...ol} />
      <path d="M50 4c8 6 12 12 14 20H36c2-8 6-14 14-20z" fill="#ef4444" {...ol} />
      <circle cx="50" cy="42" r="9" fill="#60a5fa" {...ol} />
      <circle cx="47" cy="39" r="3" fill="#fff" opacity=".7" />
      <path d="M50 58v18" stroke="#ef4444" strokeWidth="4" />
    </>
  ),
};
