import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "onion", label: "onion", category: "veg",
  Svg: () => (
    <>
      <path d="M50 26c0-8-4-14-10-18M50 26c2-8 8-14 14-18" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 24c-6 10-36 20-36 44 0 16 16 24 36 24s36-8 36-24c0-24-30-34-36-44z" fill="#e9d5ff" {...ol} />
      <path d="M50 28c-8 14-18 28-16 60M50 28c8 14 18 28 16 60M50 28v62" fill="none" stroke="#c084fc" strokeWidth="2.5" />
      <path d="M44 92l2 6M50 92v6M56 92l-2 6" stroke="#a16207" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};
