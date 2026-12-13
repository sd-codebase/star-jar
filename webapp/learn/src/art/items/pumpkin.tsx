import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "pumpkin", label: "pumpkin", category: "veg", color: "orange",
  Svg: () => (
    <>
      <path d="M50 26c0-8 2-14 8-18" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="30" cy="58" rx="22" ry="30" fill="#f97316" {...ol} />
      <ellipse cx="70" cy="58" rx="22" ry="30" fill="#f97316" {...ol} />
      <ellipse cx="50" cy="58" rx="18" ry="32" fill="#fb923c" {...ol} />
      <path d="M58 16c8-6 20-2 22 6-10 2-18 0-22-6z" fill="#4ade80" {...ol} />
    </>
  ),
};
