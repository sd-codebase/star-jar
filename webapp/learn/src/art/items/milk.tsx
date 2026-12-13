import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "milk", label: "milk", category: "food", color: "white",
  Svg: () => (
    <>
      <path d="M34 8h32v10H34z" fill="#3b82f6" {...ol} />
      <path d="M34 18h32l10 16v56H24V34z" fill="#fff" {...ol} />
      <path d="M24 34h52" {...ol} />
      <rect x="32" y="48" width="36" height="26" rx="4" fill="#3b82f6" />
      <text x="50" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" fontFamily="sans-serif">MILK</text>
      <path d="M30 26l6-8" stroke={INK} strokeWidth="2" />
    </>
  ),
};
