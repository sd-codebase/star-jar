import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "ball", label: "ball", category: "thing", color: "red",
  Svg: () => (
    <>
      <circle cx="50" cy="50" r="38" fill="#ef4444" {...ol} />
      <path d="M14 42c24 10 48 10 72 0M18 64c22 8 42 8 64 0" fill="none" stroke="#fff" strokeWidth="7" />
      <circle cx="50" cy="50" r="38" fill="none" {...ol} />
      <ellipse cx="34" cy="28" rx="8" ry="5" fill="#fff" opacity=".5" transform="rotate(-30 34 28)" />
    </>
  ),
};
