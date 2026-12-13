import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "cone", label: "cone", category: "food",
  Svg: () => (
    <>
      <path d="M28 48h44L50 96z" fill="#fbbf24" {...ol} />
      <path d="M34 56l26 20M40 50l26 20M66 56L40 76M60 50L34 70" stroke="#d97706" strokeWidth="2" />
      <path d="M24 50c-8-4-4-18 6-18 0-14 40-14 40 0 10 0 14 14 6 18z" fill="#f9a8d4" {...ol} />
      <path d="M32 34c0-12 36-12 36 0" fill="#fef3c7" {...ol} />
      <circle cx="50" cy="12" r="6" fill="#ef4444" {...ol} />
      <Eye x={42} y={42} r={3.5} />
      <Eye x={58} y={42} r={3.5} />
      <Smile x={50} y={47} w={6} />
      <Cheek x={36} y={46} r={3} />
      <Cheek x={64} y={46} r={3} />
    </>
  ),
};
