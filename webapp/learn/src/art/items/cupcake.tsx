import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "cupcake", label: "cupcake", category: "food",
  Svg: () => (
    <>
      <path d="M22 54h56l-8 38H30z" fill="#60a5fa" {...ol} />
      <path d="M36 56l2 34M50 56v34M64 56l-2 34" stroke="#1d4ed8" strokeWidth="2.5" />
      <path d="M18 56c-6-14 8-22 16-18 0-14 32-14 32 0 8-4 22 4 16 18z" fill="#f9a8d4" {...ol} />
      <circle cx="50" cy="22" r="8" fill="#ef4444" {...ol} />
      <path d="M50 14c2-6 6-8 10-8" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 46l4 2M46 42l2 4M62 46l4-2M40 52l4 0" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
