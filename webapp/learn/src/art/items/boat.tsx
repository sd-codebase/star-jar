import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "boat", label: "boat", category: "vehicle",
  Svg: () => (
    <>
      <path d="M50 8v56" stroke={INK} strokeWidth="4" />
      <path d="M54 12c16 10 26 26 28 44H54z" fill="#fff" {...ol} />
      <path d="M46 20C34 30 24 42 22 56h24z" fill="#facc15" {...ol} />
      <path d="M50 8l14 4-14 4z" fill="#ef4444" />
      <path d="M8 62h84l-12 20H20z" fill="#ef4444" {...ol} />
      <circle cx="40" cy="71" r="3" fill="#fff" />
      <circle cx="54" cy="71" r="3" fill="#fff" />
      <path d="M4 90c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 26 0" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};
