import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "butterfly", label: "butterfly", category: "bug", color: "purple",
  Svg: () => (
    <>
      <path d="M48 46C36 14 6 14 8 32c2 14 22 18 40 16zM52 46C64 14 94 14 92 32c-2 14-22 18-40 16z" fill="#a855f7" {...ol} />
      <path d="M48 52c-20 0-34 8-30 22 4 12 22 8 30-14zM52 52c20 0 34 8 30 22-4 12-22 8-30-14z" fill="#f472b6" {...ol} />
      <circle cx="26" cy="32" r="6" fill="#facc15" />
      <circle cx="74" cy="32" r="6" fill="#facc15" />
      <circle cx="30" cy="68" r="4" fill="#fff" />
      <circle cx="70" cy="68" r="4" fill="#fff" />
      <ellipse cx="50" cy="56" rx="6" ry="24" fill="#713f12" {...ol} />
      <circle cx="50" cy="28" r="9" fill="#713f12" {...ol} />
      <path d="M46 20l-6-12M54 20l6-12" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <Eye x={47} y={27} r={2} />
      <Eye x={53} y={27} r={2} />
      <Smile x={50} y={31} w={4} />
    </>
  ),
};
