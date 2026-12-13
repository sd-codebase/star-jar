import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "dog", label: "dog", category: "animal", color: "brown",
  Svg: () => (
    <>
      <ellipse cx="50" cy="54" rx="30" ry="30" fill="#d6a46b" {...ol} />
      <path d="M24 34c-14 0-16 30-6 36 6 4 10-6 10-16z" fill="#a16207" {...ol} />
      <path d="M76 34c14 0 16 30 6 36-6 4-10-6-10-16z" fill="#a16207" {...ol} />
      <ellipse cx="62" cy="44" rx="9" ry="8" fill="#a16207" />
      <Eye x={40} y={48} r={5} />
      <Eye x={60} y={48} r={5} />
      <ellipse cx="50" cy="66" rx="14" ry="10" fill="#f5deb3" {...ol} />
      <ellipse cx="50" cy="61" rx="6" ry="4" fill={INK} />
      <Smile x={50} y={68} w={10} />
    </>
  ),
};
