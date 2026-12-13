import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "truck", label: "truck", category: "vehicle", color: "green",
  Svg: () => (
    <>
      <rect x="4" y="24" width="56" height="44" rx="4" fill="#4ade80" {...ol} />
      <path d="M60 36h18l14 16v16H60z" fill="#3b82f6" {...ol} />
      <path d="M66 42h10l8 10H66z" fill="#bae6fd" {...ol} strokeWidth={2} />
      <path d="M12 34h40M12 44h40M12 54h40" stroke="#16a34a" strokeWidth="3" />
      <circle cx="22" cy="72" r="10" fill={INK} />
      <circle cx="22" cy="72" r="4" fill="#d4d4d8" />
      <circle cx="76" cy="72" r="10" fill={INK} />
      <circle cx="76" cy="72" r="4" fill="#d4d4d8" />
    </>
  ),
};
