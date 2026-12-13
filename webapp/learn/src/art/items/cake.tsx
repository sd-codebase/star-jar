import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "cake", label: "cake", category: "food", color: "pink",
  Svg: () => (
    <>
      <path d="M48 20v-10" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
      <path d="M48 4c-4 4-2 8 0 8s4-4 0-8z" fill="#facc15" />
      <rect x="14" y="50" width="72" height="36" rx="6" fill="#fde68a" {...ol} />
      <path d="M14 66h72" stroke="#f472b6" strokeWidth="6" />
      <rect x="22" y="24" width="56" height="28" rx="6" fill="#f9a8d4" {...ol} />
      <path d="M22 38c6 6 10-4 14 2s8 0 14 2 10-6 14 0 8 2 14-2" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <rect x="8" y="84" width="84" height="8" rx="4" fill="#e5e7eb" {...ol} />
    </>
  ),
};
