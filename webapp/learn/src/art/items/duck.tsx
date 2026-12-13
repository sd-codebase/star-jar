import type { ItemDef } from "../types";
import { Cheek, Eye, ol } from "../parts";

export const item: ItemDef = {
  id: "duck", label: "duck", category: "animal", color: "yellow",
  Svg: () => (
    <>
      <path d="M20 60c0-14 14-20 26-18l22-2c14 0 22 10 22 22 0 16-16 26-36 26S20 78 20 60z" fill="#facc15" {...ol} />
      <circle cx="36" cy="36" r="18" fill="#facc15" {...ol} />
      <path d="M8 38c4-6 12-6 14-2-2 6-10 8-14 2z" fill="#fb923c" {...ol} />
      <Eye x={32} y={32} r={4} />
      <Cheek x={40} y={42} />
      <path d="M52 60c8-6 20-6 26 2-8 6-18 6-26-2z" fill="#fde047" {...ol} />
    </>
  ),
};
