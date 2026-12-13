import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "fox", label: "fox", category: "animal", color: "orange",
  Svg: () => (
    <>
      <path d="M18 46L16 8l26 22M82 46l2-38-26 22" fill="#f97316" {...ol} />
      <path d="M22 26l2 14 10-6zM78 26l-2 14-10-6z" fill={INK} />
      <path d="M14 42c4-10 18-14 36-14s32 4 36 14L50 92z" fill="#f97316" {...ol} />
      <path d="M22 54c10 0 20 6 28 38 8-32 18-38 28-38" fill="#fff" {...ol} />
      <Eye x={36} y={48} r={4.5} />
      <Eye x={64} y={48} r={4.5} />
      <ellipse cx="50" cy="88" rx="6" ry="4" fill={INK} />
    </>
  ),
};
