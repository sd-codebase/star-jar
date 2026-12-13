import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "corn", label: "corn", category: "veg", color: "yellow",
  Svg: () => (
    <>
      <path d="M50 8c14 0 18 20 18 40s-6 36-18 36-18-16-18-36S36 8 50 8z" fill="#facc15" {...ol} />
      {[0, 1, 2, 3, 4, 5].map((r) => [-1, 0, 1].map((c) => (
        <circle key={`${r}${c}`} cx={50 + c * 9} cy={22 + r * 10} r="3.5" fill="#fde68a" />
      )))}
      <path d="M50 92c-16-4-28-20-26-50 10 12 16 28 26 50zM50 92c16-4 28-20 26-50-10 12-16 28-26 50z" fill="#4ade80" {...ol} />
    </>
  ),
};
