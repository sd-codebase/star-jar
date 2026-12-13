import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "orange", label: "orange", category: "fruit", color: "orange",
  Svg: () => (
    <>
      <circle cx="50" cy="56" r="36" fill="#fb923c" {...ol} />
      <path d="M50 20c4-8 14-12 22-8-4 8-14 12-22 8z" fill="#4ade80" {...ol} />
      <circle cx="50" cy="21" r="3" fill="#713f12" />
      <circle cx="36" cy="44" r="2" fill="#ea580c" />
      <circle cx="62" cy="60" r="2" fill="#ea580c" />
      <circle cx="44" cy="70" r="2" fill="#ea580c" />
      <circle cx="66" cy="40" r="2" fill="#ea580c" />
      <ellipse cx="34" cy="38" rx="6" ry="9" fill="#fff" opacity=".45" transform="rotate(30 34 38)" />
    </>
  ),
};
