import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "van", label: "van", category: "vehicle", color: "white",
  Svg: () => (
    <>
      <path d="M6 70V30c0-4 2-6 6-6h56c4 0 6 1 8 4l14 20c2 2 4 6 4 10v12z" fill="#fff" {...ol} />
      <path d="M66 32h6l12 16H66z" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="14" y="32" width="18" height="14" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <rect x="38" y="32" width="20" height="14" rx="3" fill="#bae6fd" {...ol} strokeWidth={2} />
      <path d="M6 56h88" stroke="#60a5fa" strokeWidth="5" />
      <circle cx="24" cy="72" r="10" fill={INK} />
      <circle cx="24" cy="72" r="4" fill="#d4d4d8" />
      <circle cx="76" cy="72" r="10" fill={INK} />
      <circle cx="76" cy="72" r="4" fill="#d4d4d8" />
    </>
  ),
};
