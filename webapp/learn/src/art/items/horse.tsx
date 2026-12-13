import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "horse", label: "horse", category: "animal", color: "brown",
  Svg: () => (
    <>
      <path d="M40 18l-4-12 12 8M62 18l6-12-14 6" fill="#c2733a" {...ol} />
      <path d="M36 22c10-10 30-6 32 10l4 30c2 14-4 30-20 30H40c-10 0-14-10-10-18l6-12c-8-10-8-30 0-40z" fill="#c2733a" {...ol} />
      <path d="M44 10c-14 4-18 20-16 36l8-4c-2-12 0-22 8-32zM60 14c10 4 14 14 14 26" fill="#713f12" {...ol} />
      <ellipse cx="48" cy="76" rx="18" ry="14" fill="#e7b98b" {...ol} />
      <Eye x={54} y={42} r={4.5} />
      <ellipse cx="42" cy="76" rx="3" ry="4" fill={INK} />
      <ellipse cx="56" cy="76" rx="3" ry="4" fill={INK} />
    </>
  ),
};
