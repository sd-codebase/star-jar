import type { ItemDef } from "../types";
import { Cheek, Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "rabbit", label: "rabbit", category: "animal", color: "white",
  Svg: () => (
    <>
      <ellipse cx="36" cy="24" rx="9" ry="22" fill="#fff" {...ol} />
      <ellipse cx="64" cy="24" rx="9" ry="22" fill="#fff" {...ol} />
      <ellipse cx="36" cy="24" rx="4" ry="15" fill="#f9a8d4" />
      <ellipse cx="64" cy="24" rx="4" ry="15" fill="#f9a8d4" />
      <circle cx="50" cy="62" r="30" fill="#fff" {...ol} />
      <Eye x={39} y={58} r={4.5} />
      <Eye x={61} y={58} r={4.5} />
      <path d="M46 67h8l-4 4z" fill="#f472b6" />
      <path d="M50 71v4" stroke={INK} strokeWidth="2" />
      <Smile x={50} y={76} w={8} />
      <Cheek x={32} y={70} />
      <Cheek x={68} y={70} />
    </>
  ),
};
