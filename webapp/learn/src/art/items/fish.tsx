import type { ItemDef } from "../types";
import { Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "fish", label: "fish", category: "sea", color: "orange",
  Svg: () => (
    <>
      <path d="M70 50l22-18v36z" fill="#fb923c" {...ol} />
      <ellipse cx="44" cy="50" rx="32" ry="24" fill="#fb923c" {...ol} />
      <path d="M40 28c6-10 18-12 22-6" fill="#facc15" {...ol} />
      <path d="M44 34c6 6 6 26 0 32M54 34c6 6 6 26 0 32" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
      <Eye x={26} y={44} r={5} />
      <Smile x={22} y={56} w={8} />
    </>
  ),
};
