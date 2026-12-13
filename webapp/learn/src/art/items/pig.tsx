import type { ItemDef } from "../types";
import { Cheek, Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "pig", label: "pig", category: "animal", color: "pink",
  Svg: () => (
    <>
      <path d="M22 36L18 14l20 12M78 36l4-22-20 12" fill="#f9a8d4" {...ol} />
      <circle cx="50" cy="54" r="34" fill="#f9a8d4" {...ol} />
      <Eye x={37} y={46} r={4.5} />
      <Eye x={63} y={46} r={4.5} />
      <ellipse cx="50" cy="62" rx="14" ry="10" fill="#f472b6" {...ol} />
      <ellipse cx="45" cy="62" rx="2.5" ry="4" fill={INK} />
      <ellipse cx="55" cy="62" rx="2.5" ry="4" fill={INK} />
      <Smile x={50} y={76} w={10} />
      <Cheek x={28} y={60} />
      <Cheek x={72} y={60} />
    </>
  ),
};
