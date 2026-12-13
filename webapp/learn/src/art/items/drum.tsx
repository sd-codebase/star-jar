import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "drum", label: "drum", category: "thing", color: "red",
  Svg: () => (
    <>
      <path d="M30 22L12 4M70 22L88 4" stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
      <circle cx="12" cy="4" r="5" fill="#fde68a" {...ol} strokeWidth={2} />
      <circle cx="88" cy="4" r="5" fill="#fde68a" {...ol} strokeWidth={2} />
      <path d="M14 36v40c0 8 16 14 36 14s36-6 36-14V36z" fill="#ef4444" {...ol} />
      <path d="M14 40l18 44M32 40l18 48M50 40l18 48M68 40l18 44" stroke="#facc15" strokeWidth="3" />
      <ellipse cx="50" cy="36" rx="36" ry="12" fill="#fef3c7" {...ol} />
    </>
  ),
};
