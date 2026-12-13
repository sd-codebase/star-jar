import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "bell", label: "bell", category: "thing", color: "yellow",
  Svg: () => (
    <>
      <circle cx="50" cy="12" r="6" fill="#facc15" {...ol} />
      <path d="M50 18c-18 0-26 14-26 30 0 14-6 22-12 28h76c-6-6-12-14-12-28 0-16-8-30-26-30z" fill="#facc15" {...ol} />
      <circle cx="50" cy="84" r="8" fill="#ca8a04" {...ol} />
      <path d="M12 76h76" {...ol} />
      <path d="M34 40c0-6 4-12 10-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <path d="M10 30l-6-4M8 46H2M90 30l6-4M92 46h6" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
