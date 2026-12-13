import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "sun", label: "sun", category: "nature", color: "yellow",
  Svg: () => (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M50 4l6 14H44z" fill="#fb923c" transform={`rotate(${i * 36} 50 50)`} {...ol} strokeWidth={2} />
      ))}
      <circle cx="50" cy="50" r="28" fill="#facc15" {...ol} />
      <Eye x={41} y={46} r={4} />
      <Eye x={59} y={46} r={4} />
      <Smile x={50} y={57} w={12} />
      <Cheek x={36} y={56} />
      <Cheek x={64} y={56} />
    </>
  ),
};
