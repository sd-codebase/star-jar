import type { ItemDef } from "../types";
import { Cheek, Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "bear", label: "bear", category: "animal", color: "brown",
  Svg: () => (
    <>
      <circle cx="22" cy="24" r="13" fill="#a16207" {...ol} />
      <circle cx="78" cy="24" r="13" fill="#a16207" {...ol} />
      <circle cx="22" cy="24" r="6" fill="#d6a46b" />
      <circle cx="78" cy="24" r="6" fill="#d6a46b" />
      <circle cx="50" cy="54" r="36" fill="#a16207" {...ol} />
      <ellipse cx="50" cy="66" rx="16" ry="12" fill="#d6a46b" {...ol} />
      <ellipse cx="50" cy="60" rx="6" ry="4" fill={INK} />
      <Smile x={50} y={68} w={10} />
      <Eye x={38} y={48} r={4.5} />
      <Eye x={62} y={48} r={4.5} />
      <Cheek x={28} y={62} />
      <Cheek x={72} y={62} />
    </>
  ),
};
