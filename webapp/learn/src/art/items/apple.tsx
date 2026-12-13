import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "apple", label: "apple", category: "fruit", color: "red",
  Svg: () => (
    <>
      <path d="M50 28c-8-6-30-6-32 18-2 22 14 40 24 40 4 0 5-2 8-2s4 2 8 2c10 0 26-18 24-40-2-24-24-24-32-18z" fill="#ef4444" {...ol} />
      <path d="M50 28c0-8 2-14 6-18" fill="none" {...ol} />
      <path d="M54 20c6-8 16-8 20-4-6 6-14 8-20 4z" fill="#4ade80" {...ol} />
      <ellipse cx="32" cy="44" rx="5" ry="9" fill="#fff" opacity="0.5" />
    </>
  ),
};
