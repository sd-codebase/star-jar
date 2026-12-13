import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "leaf", label: "leaf", category: "nature", color: "green",
  Svg: () => (
    <>
      <path d="M16 84C10 44 40 12 88 12c2 48-28 76-72 72z" fill="#4ade80" {...ol} />
      <path d="M16 84L80 20M40 60l-4-18M40 60l18 2M56 44l-2-16M56 44l16 2" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 84l-8 8" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};
