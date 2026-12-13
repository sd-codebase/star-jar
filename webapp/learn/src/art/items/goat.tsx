import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "goat", label: "goat", category: "animal",
  Svg: () => (
    <>
      <path d="M38 22c-6-10-2-18 6-18M62 22c6-10 2-18-6-18" fill="none" stroke="#a16207" strokeWidth="6" strokeLinecap="round" />
      <path d="M28 34l-18 4 14 8M72 34l18 4-14 8" fill="#e7e5e4" {...ol} />
      <path d="M28 34c0-10 10-16 22-16s22 6 22 16l-6 34c-2 8-8 12-16 12s-14-4-16-12z" fill="#f5f5f4" {...ol} />
      <path d="M44 78l6 16 6-16" fill="#e7e5e4" {...ol} />
      <Eye x={40} y={42} r={4.5} />
      <Eye x={60} y={42} r={4.5} />
      <ellipse cx="45" cy="60" rx="2.5" ry="3.5" fill={INK} />
      <ellipse cx="55" cy="60" rx="2.5" ry="3.5" fill={INK} />
      <Smile x={50} y={68} w={8} />
    </>
  ),
};
