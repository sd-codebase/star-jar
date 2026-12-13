import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "balloon", label: "balloon", category: "thing", color: "blue",
  Svg: () => (
    <>
      <path d="M50 72c-4 8 6 12 0 18s2 8 0 10" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M50 6c18 0 30 14 30 32 0 20-16 34-30 34S20 58 20 38C20 20 32 6 50 6z" fill="#3b82f6" {...ol} />
      <path d="M44 72h12l-6 6z" fill="#3b82f6" {...ol} strokeWidth={2} />
      <ellipse cx="38" cy="26" rx="5" ry="10" fill="#fff" opacity=".55" transform="rotate(20 38 26)" />
    </>
  ),
};
