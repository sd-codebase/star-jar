import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "shark", label: "shark", category: "sea", color: "grey",
  Svg: () => (
    <>
      <path d="M44 34l10-24 10 26z" fill="#94a3b8" {...ol} />
      <path d="M80 54l16-18-4 22 4 20-16-16z" fill="#94a3b8" {...ol} />
      <path d="M6 56c8-16 28-24 48-24s30 10 30 22-12 22-34 22C28 76 12 68 6 56z" fill="#94a3b8" {...ol} />
      <path d="M8 58c10 10 26 14 44 12" fill="#f1f5f9" {...ol} />
      <path d="M40 74l6 12 4-10" fill="#94a3b8" {...ol} />
      <Eye x={24} y={50} r={4} />
      <path d="M12 62l4 4 4-4 4 4 4-4 4 4" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M44 48v8M50 48v8" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
};
