import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "train", label: "train", category: "vehicle", color: "red",
  Svg: () => (
    <>
      <path d="M22 26c-4-8 2-14 8-10 2-6 10-6 12 0" fill="#e5e7eb" {...ol} strokeWidth={2} />
      <rect x="20" y="28" width="14" height="18" fill={INK} />
      <rect x="54" y="20" width="36" height="50" rx="4" fill="#ef4444" {...ol} />
      <rect x="62" y="28" width="20" height="16" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="8" y="44" width="48" height="26" rx="4" fill="#3b82f6" {...ol} />
      <path d="M8 70h82" {...ol} />
      <path d="M4 70l4-10v10z" fill="#facc15" {...ol} strokeWidth={2} />
      <circle cx="22" cy="76" r="9" fill={INK} />
      <circle cx="46" cy="76" r="9" fill={INK} />
      <circle cx="76" cy="76" r="11" fill={INK} />
      <circle cx="76" cy="76" r="4" fill="#d4d4d8" />
      <circle cx="22" cy="76" r="3" fill="#d4d4d8" />
      <circle cx="46" cy="76" r="3" fill="#d4d4d8" />
    </>
  ),
};
