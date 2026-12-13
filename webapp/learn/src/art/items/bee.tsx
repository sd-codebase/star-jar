import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "bee", label: "bee", category: "bug", color: "yellow",
  Svg: () => (
    <>
      <ellipse cx="40" cy="28" rx="14" ry="18" fill="#e0f2fe" {...ol} transform="rotate(-20 40 28)" />
      <ellipse cx="62" cy="28" rx="14" ry="18" fill="#e0f2fe" {...ol} transform="rotate(20 62 28)" />
      <ellipse cx="50" cy="58" rx="34" ry="26" fill="#facc15" {...ol} />
      <path d="M46 33c-4 16-4 34 0 50M62 35c-4 14-4 30 0 46" fill="none" stroke={INK} strokeWidth="7" />
      <path d="M84 58l10 2-10 4" fill={INK} />
      <circle cx="28" cy="56" r="16" fill="#facc15" {...ol} />
      <Eye x={24} y={52} r={4} />
      <Smile x={24} y={62} w={8} />
      <path d="M20 40l-4-12M32 40l2-12" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
};
