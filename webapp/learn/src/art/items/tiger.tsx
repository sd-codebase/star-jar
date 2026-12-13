import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "tiger", label: "tiger", category: "animal", color: "orange",
  Svg: () => (
    <>
      <circle cx="24" cy="26" r="10" fill="#fb923c" {...ol} />
      <circle cx="76" cy="26" r="10" fill="#fb923c" {...ol} />
      <ellipse cx="50" cy="54" rx="36" ry="32" fill="#fb923c" {...ol} />
      <path d="M50 22v12M40 24l2 10M60 24l-2 10M14 48h10M16 60h10M86 48H76M84 60H74" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="50" cy="68" rx="20" ry="14" fill="#fff" {...ol} />
      <Eye x={38} y={48} r={4.5} />
      <Eye x={62} y={48} r={4.5} />
      <path d="M44 60h12l-6 6z" fill={INK} />
      <Smile x={50} y={72} w={10} />
    </>
  ),
};
