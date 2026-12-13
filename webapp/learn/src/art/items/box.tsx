import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "box", label: "box", category: "thing", color: "brown",
  Svg: () => (
    <>
      <path d="M10 36l40-16 40 16-40 16z" fill="#e7b98b" {...ol} />
      <path d="M10 36v38l40 18V52z" fill="#c2733a" {...ol} />
      <path d="M90 36v38L50 92V52z" fill="#d6a46b" {...ol} />
      <path d="M30 28l40 16v12" fill="none" stroke="#fde68a" strokeWidth="6" />
      <path d="M10 36L2 50l40 16 8-14M90 36l8 14-40 16-8-14" fill="#e7b98b" {...ol} />
    </>
  ),
};
