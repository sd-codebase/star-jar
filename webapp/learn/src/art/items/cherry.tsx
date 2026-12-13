import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "cherry", label: "cherry", category: "fruit", color: "red",
  Svg: () => (
    <>
      <path d="M30 62c4-24 16-40 30-50M70 64c0-22-4-38-10-52" fill="none" stroke="#713f12" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 12c10-6 24-2 26 4-10 6-20 4-26-4z" fill="#4ade80" {...ol} />
      <circle cx="30" cy="72" r="18" fill="#dc2626" {...ol} />
      <circle cx="70" cy="72" r="18" fill="#dc2626" {...ol} />
      <circle cx="24" cy="66" r="4" fill="#fff" opacity=".55" />
      <circle cx="64" cy="66" r="4" fill="#fff" opacity=".55" />
    </>
  ),
};
