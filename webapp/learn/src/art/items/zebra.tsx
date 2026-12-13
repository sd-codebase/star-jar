import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "zebra", label: "zebra", category: "animal",
  Svg: () => (
    <>
      <path d="M32 26L26 6l14 14M68 26l6-20-14 14" fill="#fff" {...ol} />
      <path d="M44 14c4-6 12-6 14 0l-2 14H46z" fill={INK} />
      <path d="M26 40c0-16 10-24 24-24s24 8 24 24v24H26z" fill="#fff" {...ol} />
      <path d="M28 34h10M28 46h8M72 34H62M72 46h-8M44 22l2 8M56 22l-2 8" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="50" cy="72" rx="24" ry="18" fill="#a1a1aa" {...ol} />
      <Eye x={40} y={46} r={4.5} />
      <Eye x={60} y={46} r={4.5} />
      <ellipse cx="42" cy="72" rx="3" ry="4" fill={INK} />
      <ellipse cx="58" cy="72" rx="3" ry="4" fill={INK} />
      <path d="M44 82q6 4 12 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
};
