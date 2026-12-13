import type { ItemDef } from "../types";
import { Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "flower", label: "flower", category: "nature", color: "pink",
  Svg: () => (
    <>
      <path d="M50 60v34" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 82c-12-2-18-10-18-16 10 0 16 6 18 16zM50 76c10-2 16-8 16-14-8 0-14 4-16 14z" fill="#4ade80" {...ol} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="50" cy="20" rx="11" ry="15" fill="#f472b6" transform={`rotate(${i * 60} 50 38)`} {...ol} />
      ))}
      <circle cx="50" cy="38" r="12" fill="#facc15" {...ol} />
      <Eye x={46} y={36} r={2.5} />
      <Eye x={54} y={36} r={2.5} />
      <Smile x={50} y={42} w={6} />
    </>
  ),
};
