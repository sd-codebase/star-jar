import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "car", label: "car", category: "vehicle", color: "red",
  Svg: () => (
    <>
      <path d="M8 66V52c0-4 3-6 7-6h10l10-16h30l12 16h8c4 0 7 3 7 7v13z" fill="#ef4444" {...ol} />
      <path d="M38 34h12v12H30zM54 34h10l8 12H54z" fill="#bae6fd" {...ol} />
      <circle cx="28" cy="68" r="10" fill={INK} />
      <circle cx="28" cy="68" r="4" fill="#d4d4d8" />
      <circle cx="74" cy="68" r="10" fill={INK} />
      <circle cx="74" cy="68" r="4" fill="#d4d4d8" />
      <rect x="86" y="52" width="6" height="5" rx="2" fill="#facc15" />
    </>
  ),
};
