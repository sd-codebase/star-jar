import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "snail", label: "snail", category: "bug",
  Svg: () => (
    <>
      <path d="M22 42l-6-20M30 42l2-20" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="20" r="4" fill={INK} />
      <circle cx="32" cy="20" r="4" fill={INK} />
      <path d="M8 80c0-10 8-14 14-14V48c0-8 6-12 12-12s10 6 10 12v18h44c4 0 4 14-4 14z" fill="#fde68a" {...ol} />
      <circle cx="62" cy="52" r="26" fill="#fb923c" {...ol} />
      <path d="M62 52c0-4 6-4 6 0 0 8-12 8-12 0 0-10 18-12 18 0 0 12-22 14-24 0" fill="none" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" />
      <Eye x={28} y={50} r={3.5} />
      <Smile x={30} y={58} w={6} />
    </>
  ),
};
