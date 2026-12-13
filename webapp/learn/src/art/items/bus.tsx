import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "bus", label: "bus", category: "vehicle", color: "yellow",
  Svg: () => (
    <>
      <rect x="6" y="22" width="88" height="50" rx="10" fill="#facc15" {...ol} />
      <rect x="14" y="30" width="16" height="16" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="34" y="30" width="16" height="16" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="54" y="30" width="16" height="16" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="76" y="30" width="12" height="30" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <path d="M6 54h70" stroke="#ea580c" strokeWidth="4" />
      <circle cx="26" cy="74" r="10" fill={INK} />
      <circle cx="26" cy="74" r="4" fill="#d4d4d8" />
      <circle cx="74" cy="74" r="10" fill={INK} />
      <circle cx="74" cy="74" r="4" fill="#d4d4d8" />
    </>
  ),
};
