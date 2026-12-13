import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "bag", label: "bag", category: "thing", color: "purple",
  Svg: () => (
    <>
      <path d="M34 30v-8c0-8 6-14 16-14s16 6 16 14v8" fill="none" stroke="#7e22ce" strokeWidth="6" strokeLinecap="round" />
      <rect x="16" y="28" width="68" height="64" rx="16" fill="#a855f7" {...ol} />
      <rect x="28" y="56" width="44" height="28" rx="8" fill="#d8b4fe" {...ol} />
      <path d="M28 66h44" stroke="#7e22ce" strokeWidth="3" />
      <circle cx="50" cy="44" r="5" fill="#facc15" {...ol} strokeWidth={2} />
    </>
  ),
};
