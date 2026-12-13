import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "starfish", label: "starfish", category: "sea", color: "pink",
  Svg: () => (
    <>
      <path d="M50 6c6 0 8 22 12 26s26 0 28 6-18 16-20 22 8 26 2 30-20-12-22-12-16 16-22 12 4-24 2-30S6 44 10 38s24-2 28-6 6-26 12-26z" fill="#f472b6" {...ol} />
      {[[50, 20], [76, 40], [66, 74], [34, 74], [24, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#fbcfe8" />
      ))}
      <Eye x={43} y={46} r={4} />
      <Eye x={57} y={46} r={4} />
      <Smile x={50} y={55} w={10} />
      <Cheek x={38} y={56} r={3} />
      <Cheek x={62} y={56} r={3} />
    </>
  ),
};
