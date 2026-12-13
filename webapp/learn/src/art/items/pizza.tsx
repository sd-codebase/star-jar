import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "pizza", label: "pizza", category: "food",
  Svg: () => (
    <>
      <path d="M10 20c26-10 54-10 80 0L50 94z" fill="#fde047" {...ol} />
      <path d="M10 20c26-10 54-10 80 0l-4 10c-24-8-48-8-72 0z" fill="#d97706" {...ol} />
      <circle cx="36" cy="40" r="7" fill="#ef4444" {...ol} strokeWidth={2} />
      <circle cx="62" cy="42" r="7" fill="#ef4444" {...ol} strokeWidth={2} />
      <circle cx="50" cy="62" r="6" fill="#ef4444" {...ol} strokeWidth={2} />
      <path d="M46 34l4 4M56 56l4 2M38 54l2 4" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
