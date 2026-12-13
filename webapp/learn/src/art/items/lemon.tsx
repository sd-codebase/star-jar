import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "lemon", label: "lemon", category: "fruit", color: "yellow",
  Svg: () => (
    <>
      <path d="M8 54c4-2 6-4 8-8 8-16 22-24 36-24s26 6 32 20c2 4 4 8 8 10-4 2-6 4-8 8-6 14-18 22-32 22S22 76 16 62c-2-4-4-6-8-8z" fill="#fde047" {...ol} />
      <path d="M52 22c2-8 8-12 16-10-2 8-8 12-16 10z" fill="#4ade80" {...ol} />
      <ellipse cx="36" cy="42" rx="10" ry="5" fill="#fff" opacity=".5" transform="rotate(-20 36 42)" />
    </>
  ),
};
