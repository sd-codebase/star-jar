import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "jam", label: "jam", category: "food",
  Svg: () => (
    <>
      <rect x="22" y="32" width="56" height="58" rx="10" fill="#dc2626" {...ol} />
      <rect x="22" y="32" width="56" height="16" fill="#bfdbfe" opacity=".5" />
      <path d="M18 18h64v14H18z" fill="#f472b6" {...ol} />
      <path d="M18 24c8 6 12-4 18 2s10-4 16 2 10-4 16 2 8-2 14-2" fill="none" stroke="#fff" strokeWidth="3" />
      <rect x="30" y="54" width="40" height="24" rx="6" fill="#fff" {...ol} strokeWidth={2} />
      <path d="M50 74c-10-6-12-14-6-16 4-1 6 2 6 2s2-3 6-2c6 2 4 10-6 16z" fill="#ef4444" />
    </>
  ),
};
