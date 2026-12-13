import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "cup", label: "cup", category: "thing", color: "green",
  Svg: () => (
    <>
      <path d="M72 40c14 0 18 10 14 18s-12 10-18 8" fill="none" stroke="#16a34a" strokeWidth="7" strokeLinecap="round" />
      <path d="M16 30h60l-6 50c-1 6-6 10-12 10H34c-6 0-11-4-12-10z" fill="#4ade80" {...ol} />
      <ellipse cx="46" cy="30" rx="30" ry="6" fill="#a16207" {...ol} />
      <path d="M38 18c-4-6 4-8 0-14M52 18c-4-6 4-8 0-14" fill="none" stroke="#a1a1aa" strokeWidth="3" strokeLinecap="round" />
      <Eye x={38} y={54} r={4} />
      <Eye x={56} y={54} r={4} />
      <Smile x={47} y={64} w={8} />
      <Cheek x={32} y={64} />
      <Cheek x={62} y={64} />
    </>
  ),
};
