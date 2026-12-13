import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "octopus", label: "octopus", category: "sea", color: "purple",
  Svg: () => (
    <>
      {[16, 30, 44, 58, 72, 86].map((x, i) => (
        <path key={i} d={`M${x < 50 ? x + 10 : x - 10} 60c${x < 50 ? -8 : 8} 10 ${x < 50 ? -12 : 12} 20 ${x < 50 ? -6 : 6} 30`} fill="none" stroke="#a855f7" strokeWidth="8" strokeLinecap="round" />
      ))}
      <path d="M18 56c0-24 14-44 32-44s32 20 32 44c0 8-14 10-32 10S18 64 18 56z" fill="#a855f7" {...ol} />
      <Eye x={40} y={44} r={5} />
      <Eye x={60} y={44} r={5} />
      <Smile x={50} y={54} w={12} />
      <Cheek x={32} y={52} />
      <Cheek x={68} y={52} />
      <circle cx="40" cy="24" r="4" fill="#d8b4fe" />
      <circle cx="58" cy="20" r="3" fill="#d8b4fe" />
    </>
  ),
};
