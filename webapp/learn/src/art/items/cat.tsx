import type { ItemDef } from "../types";
import { Cheek, Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "cat", label: "cat", category: "animal", color: "orange",
  Svg: () => (
    <>
      <path d="M22 44L18 14l22 14M78 44l4-30-22 14" fill="#fb923c" {...ol} />
      <ellipse cx="50" cy="54" rx="34" ry="30" fill="#fb923c" {...ol} />
      <path d="M38 30l4 10M50 26v12M62 30l-4 10" stroke="#ea580c" strokeWidth="4" strokeLinecap="round" />
      <Eye x={38} y={52} r={5} />
      <Eye x={62} y={52} r={5} />
      <path d="M46 62h8l-4 4z" fill="#f472b6" {...ol} strokeWidth={2} />
      <path d="M44 70q6 4 6-4q0 8 6 4" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M10 60l18 2M10 70l18-2M90 60l-18 2M90 70l-18-2" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Cheek x={30} y={64} />
      <Cheek x={70} y={64} />
    </>
  ),
};
