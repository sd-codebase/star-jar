import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "pear", label: "pear", category: "fruit", color: "green",
  Svg: () => (
    <>
      <path d="M50 22c0-6 2-12 6-16" fill="none" stroke="#713f12" strokeWidth="4" strokeLinecap="round" />
      <path d="M54 16c6-6 16-4 18 0-6 6-14 6-18 0z" fill="#16a34a" {...ol} />
      <path d="M50 20c-10 0-14 8-14 18 0 8-16 16-16 32 0 14 14 22 30 22s30-8 30-22c0-16-16-24-16-32 0-10-4-18-14-18z" fill="#a3e635" {...ol} />
      <ellipse cx="36" cy="64" rx="5" ry="10" fill="#fff" opacity=".45" />
    </>
  ),
};
