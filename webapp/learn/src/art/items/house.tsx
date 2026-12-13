import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "house", label: "house", category: "thing",
  Svg: () => (
    <>
      <rect x="64" y="14" width="10" height="20" fill="#a16207" {...ol} />
      <path d="M18 48v44h64V48" fill="#fde68a" {...ol} />
      <path d="M6 52L50 12l44 40" fill="#ef4444" {...ol} />
      <path d="M6 52L50 12l44 40H6z" fill="#ef4444" {...ol} />
      <rect x="40" y="64" width="20" height="28" rx="2" fill="#60a5fa" {...ol} />
      <circle cx="55" cy="78" r="2" fill="#fff" />
      <rect x="24" y="60" width="12" height="12" fill="#bae6fd" {...ol} />
      <rect x="64" y="60" width="12" height="12" fill="#bae6fd" {...ol} />
    </>
  ),
};
