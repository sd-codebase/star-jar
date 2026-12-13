import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "clock", label: "clock", category: "thing",
  Svg: () => (
    <>
      <circle cx="22" cy="16" r="10" fill="#ef4444" {...ol} />
      <circle cx="78" cy="16" r="10" fill="#ef4444" {...ol} />
      <path d="M26 86l-6 8M74 86l6 8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="54" r="36" fill="#ef4444" {...ol} />
      <circle cx="50" cy="54" r="28" fill="#fff" {...ol} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="50" cy="30" r="1.8" fill={INK} transform={`rotate(${i * 30} 50 54)`} />
      ))}
      <path d="M50 54V36M50 54l12 6" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="54" r="3" fill={INK} />
    </>
  ),
};
