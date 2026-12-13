import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "book", label: "book", category: "thing", color: "blue",
  Svg: () => (
    <>
      <path d="M18 14h58c4 0 6 2 6 6v66H24c-4 0-6-2-6-6z" fill="#3b82f6" {...ol} />
      <path d="M18 76c0-4 2-6 6-6h58v16H24c-4 0-6-2-6-6z" fill="#fff" {...ol} />
      <path d="M28 14v56" stroke="#1d4ed8" strokeWidth="4" />
      <rect x="38" y="28" width="32" height="16" rx="3" fill="#fde047" {...ol} strokeWidth={2} />
      <path d="M30 76h46M30 82h46" stroke="#d4d4d8" strokeWidth="2" />
    </>
  ),
};
