import type { ItemDef } from "../types";
import { Cheek, Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "mouse", label: "mouse", category: "animal", color: "grey",
  Svg: () => (
    <>
      <circle cx="24" cy="30" r="18" fill="#a1a1aa" {...ol} />
      <circle cx="76" cy="30" r="18" fill="#a1a1aa" {...ol} />
      <circle cx="24" cy="30" r="10" fill="#f9a8d4" />
      <circle cx="76" cy="30" r="10" fill="#f9a8d4" />
      <path d="M18 56c0-18 14-26 32-26s32 8 32 26c0 16-16 30-32 30S18 72 18 56z" fill="#d4d4d8" {...ol} />
      <Eye x={38} y={54} r={4.5} />
      <Eye x={62} y={54} r={4.5} />
      <circle cx="50" cy="66" r="5" fill="#f472b6" {...ol} strokeWidth={2} />
      <path d="M12 62l22 4M12 72l22-2M88 62l-22 4M88 72l-22-2" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Cheek x={32} y={66} />
      <Cheek x={68} y={66} />
    </>
  ),
};
