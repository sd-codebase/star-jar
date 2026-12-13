import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "tree", label: "tree", category: "nature", color: "green",
  Svg: () => (
    <>
      <path d="M42 60h16l4 34H38z" fill="#a16207" {...ol} />
      <circle cx="30" cy="48" r="20" fill="#16a34a" {...ol} />
      <circle cx="70" cy="48" r="20" fill="#16a34a" {...ol} />
      <circle cx="50" cy="30" r="24" fill="#22c55e" {...ol} />
      <circle cx="50" cy="52" r="18" fill="#22c55e" />
      <circle cx="36" cy="38" r="4" fill="#ef4444" />
      <circle cx="62" cy="26" r="4" fill="#ef4444" />
      <circle cx="66" cy="52" r="4" fill="#ef4444" />
    </>
  ),
};
