import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "ant", label: "ant", category: "bug", color: "red",
  Svg: () => (
    <>
      <path d="M40 62l-10 20M50 62v22M60 62l10 20M40 62l-16 6M60 62l16 6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M22 28l-6-16M30 26l2-16" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="12" r="3" fill={INK} />
      <circle cx="32" cy="10" r="3" fill={INK} />
      <ellipse cx="78" cy="58" rx="18" ry="15" fill="#ef4444" {...ol} />
      <ellipse cx="52" cy="56" rx="12" ry="10" fill="#ef4444" {...ol} />
      <circle cx="28" cy="42" r="16" fill="#ef4444" {...ol} />
      <Eye x={22} y={40} r={4} />
      <Eye x={34} y={40} r={4} />
      <Smile x={28} y={49} w={8} />
    </>
  ),
};
