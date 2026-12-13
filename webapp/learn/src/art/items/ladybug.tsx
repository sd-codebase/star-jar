import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "ladybug", label: "ladybug", category: "bug", color: "red",
  Svg: () => (
    <>
      <path d="M20 54l-12-4M22 70l-12 6M80 54l12-4M78 70l12 6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="60" r="34" fill="#ef4444" {...ol} />
      <path d="M50 26v68" stroke={INK} strokeWidth="3" />
      <circle cx="34" cy="50" r="6" fill={INK} />
      <circle cx="66" cy="50" r="6" fill={INK} />
      <circle cx="32" cy="72" r="5" fill={INK} />
      <circle cx="68" cy="72" r="5" fill={INK} />
      <path d="M28 30c0-14 44-14 44 0z" fill={INK} {...ol} />
      <circle cx="50" cy="24" r="14" fill={INK} />
      <circle cx="44" cy="22" r="4" fill="#fff" />
      <circle cx="56" cy="22" r="4" fill="#fff" />
      <Eye x={44} y={22} r={2} />
      <Eye x={56} y={22} r={2} />
      <Smile x={50} y={29} w={6} />
      <path d="M44 12l-6-8M56 12l6-8" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
};
