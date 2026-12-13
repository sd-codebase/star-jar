import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "tomato", label: "tomato", category: "veg", color: "red",
  Svg: () => (
    <>
      <path d="M50 26c-20-4-40 8-40 30s18 34 40 34 40-12 40-34-20-34-40-30z" fill="#ef4444" {...ol} />
      <path d="M50 30l-16-6 10-2-8-8 12 4 2-8 4 8 12-4-8 8 10 2z" fill="#16a34a" {...ol} strokeWidth={2} />
      <Eye x={40} y={54} r={4} />
      <Eye x={60} y={54} r={4} />
      <Smile x={50} y={64} w={10} />
      <Cheek x={32} y={64} />
      <Cheek x={68} y={64} />
    </>
  ),
};
