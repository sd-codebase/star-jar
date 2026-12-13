import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "carrot", label: "carrot", category: "veg", color: "orange",
  Svg: () => (
    <>
      <path d="M50 30l-8-20M50 30l2-22M50 30l12-18" fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 32h28c2 0 3 2 2 4L52 90c-1 3-3 3-4 0L34 36c-1-2 0-4 2-4z" fill="#fb923c" {...ol} />
      <path d="M42 46h8M46 60h7M48 74h5" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
