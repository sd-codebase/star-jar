import type { ItemDef } from "../types";
import { Cheek, Eye, ol } from "../parts";

export const item: ItemDef = {
  id: "elephant", label: "elephant", category: "animal", color: "grey",
  Svg: () => (
    <>
      <ellipse cx="18" cy="46" rx="16" ry="22" fill="#a1a1aa" {...ol} />
      <ellipse cx="82" cy="46" rx="16" ry="22" fill="#a1a1aa" {...ol} />
      <ellipse cx="18" cy="46" rx="9" ry="14" fill="#f9a8d4" />
      <ellipse cx="82" cy="46" rx="9" ry="14" fill="#f9a8d4" />
      <circle cx="50" cy="44" r="28" fill="#a1a1aa" {...ol} />
      <path d="M42 60c0 16-4 24 4 30 6 4 12 0 10-6-2-6-4-10-4-24z" fill="#a1a1aa" {...ol} />
      <Eye x={40} y={42} r={4.5} />
      <Eye x={60} y={42} r={4.5} />
      <Cheek x={32} y={54} />
      <Cheek x={68} y={54} />
      <path d="M46 72h6M46 80h7" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};
