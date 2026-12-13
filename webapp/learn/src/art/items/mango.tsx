import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "mango", label: "mango", category: "fruit",
  Svg: () => (
    <>
      <path d="M62 18c18 4 28 22 24 42-4 22-24 32-44 30C20 88 8 72 14 56c6-14 22-12 28-26 4-8 10-14 20-12z" fill="#fbbf24" {...ol} />
      <path d="M62 18c10 4 20 16 22 30-14-4-22-12-22-30z" fill="#ef4444" opacity=".55" />
      <path d="M62 18c0-6-2-10-6-12" fill="none" stroke="#713f12" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 10c-10-6-24-2-26 4 10 6 20 4 26-4z" fill="#4ade80" {...ol} />
      <ellipse cx="34" cy="62" rx="6" ry="10" fill="#fff" opacity=".45" transform="rotate(30 34 62)" />
    </>
  ),
};
