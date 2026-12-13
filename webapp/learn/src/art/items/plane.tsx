import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "plane", label: "plane", category: "vehicle",
  Svg: () => (
    <>
      <path d="M44 46L24 14h12l26 30zM44 58L24 88h12l26-28z" fill="#3b82f6" {...ol} />
      <path d="M14 42l-8-16h8l12 16z" fill="#ef4444" {...ol} />
      <path d="M8 46h70c10 0 16 3 16 6s-6 6-16 6H14c-4 0-6-4-6-6z" fill="#fff" {...ol} />
      <circle cx="56" cy="52" r="3" fill="#60a5fa" />
      <circle cx="66" cy="52" r="3" fill="#60a5fa" />
      <circle cx="46" cy="52" r="3" fill="#60a5fa" />
      <path d="M82 48c4 0 8 2 10 4h-10z" fill="#60a5fa" />
    </>
  ),
};
