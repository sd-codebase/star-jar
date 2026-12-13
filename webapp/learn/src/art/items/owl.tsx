import type { ItemDef } from "../types";
import { Eye, ol } from "../parts";

export const item: ItemDef = {
  id: "owl", label: "owl", category: "animal", color: "brown",
  Svg: () => (
    <>
      <path d="M20 26l10 10M80 26L70 36" stroke="#713f12" strokeWidth="6" strokeLinecap="round" />
      <path d="M20 24c4 4 10 10 30 10s26-6 30-10v46c0 14-14 24-30 24S20 84 20 70z" fill="#a16207" {...ol} />
      <ellipse cx="50" cy="70" rx="18" ry="20" fill="#f5deb3" />
      <path d="M42 64q4 4 8 0q4 4 8 0M40 74q5 4 10 0q5 4 10 0" fill="none" stroke="#a16207" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="36" cy="44" r="12" fill="#fff" {...ol} />
      <circle cx="64" cy="44" r="12" fill="#fff" {...ol} />
      <Eye x={37} y={45} r={6} />
      <Eye x={63} y={45} r={6} />
      <path d="M46 54l4 8 4-8z" fill="#fb923c" {...ol} strokeWidth={2} />
    </>
  ),
};
