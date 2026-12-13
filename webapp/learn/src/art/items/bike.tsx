import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "bike", label: "bike", category: "vehicle",
  Svg: () => (
    <>
      <circle cx="22" cy="66" r="18" fill="none" stroke={INK} strokeWidth="6" />
      <circle cx="78" cy="66" r="18" fill="none" stroke={INK} strokeWidth="6" />
      <circle cx="22" cy="66" r="3" fill={INK} />
      <circle cx="78" cy="66" r="3" fill={INK} />
      <path d="M22 66l18-30h32L50 66H22zM50 66L36 26M72 36l6 30M66 22l8 14" fill="none" stroke="#ef4444" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M28 24h16" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M62 22h10" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="66" r="5" fill="#facc15" {...ol} strokeWidth={2} />
    </>
  ),
};
