import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "monkey", label: "monkey", category: "animal", color: "brown",
  Svg: () => (
    <>
      <circle cx="16" cy="50" r="12" fill="#a16207" {...ol} />
      <circle cx="84" cy="50" r="12" fill="#a16207" {...ol} />
      <circle cx="16" cy="50" r="6" fill="#f5deb3" />
      <circle cx="84" cy="50" r="6" fill="#f5deb3" />
      <circle cx="50" cy="50" r="34" fill="#a16207" {...ol} />
      <path d="M50 40c-6-12-26-10-24 6 0 8 4 12 4 16 0 12 10 22 20 22s20-10 20-22c0-4 4-8 4-16 2-16-18-18-24-6z" fill="#f5deb3" {...ol} />
      <Eye x={40} y={46} r={4.5} />
      <Eye x={60} y={46} r={4.5} />
      <circle cx="46" cy="60" r="2" fill={INK} />
      <circle cx="54" cy="60" r="2" fill={INK} />
      <Smile x={50} y={68} w={16} />
    </>
  ),
};
