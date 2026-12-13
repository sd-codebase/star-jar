import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "key", label: "key", category: "thing", color: "yellow",
  Svg: () => (
    <>
      <path d="M42 50h48v10h-8v12h-10V60h-6v8H56v-8H42z" fill="#facc15" {...ol} />
      <circle cx="28" cy="54" r="20" fill="#facc15" {...ol} />
      <circle cx="28" cy="54" r="8" fill="#fff8e7" {...ol} />
    </>
  ),
};
