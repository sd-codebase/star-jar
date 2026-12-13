import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "cow", label: "cow", category: "animal",
  Svg: () => (
    <>
      <path d="M28 26c-6-8-4-16 2-18M72 26c6-8 4-16-2-18" fill="none" stroke="#d6d3d1" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 34c-14-4-18 8-8 12l10 2M78 34c14-4 18 8 8 12l-10 2" fill="#fff" {...ol} />
      <ellipse cx="50" cy="46" rx="28" ry="26" fill="#fff" {...ol} />
      <path d="M30 26c10 0 14 10 8 18-6 6-16 2-16-8z" fill={INK} />
      <path d="M70 52c8 2 8 10 2 12-4-2-6-6-2-12z" fill={INK} />
      <Eye x={40} y={44} r={4.5} />
      <Eye x={60} y={44} r={4.5} />
      <ellipse cx="50" cy="70" rx="22" ry="16" fill="#fbcfe8" {...ol} />
      <ellipse cx="42" cy="68" rx="3" ry="4" fill={INK} />
      <ellipse cx="58" cy="68" rx="3" ry="4" fill={INK} />
      <Smile x={50} y={78} w={10} />
    </>
  ),
};
