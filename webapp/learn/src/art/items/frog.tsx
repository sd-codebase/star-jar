import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "frog", label: "frog", category: "animal", color: "green",
  Svg: () => (
    <>
      <ellipse cx="50" cy="62" rx="36" ry="26" fill="#4ade80" {...ol} />
      <circle cx="32" cy="34" r="13" fill="#4ade80" {...ol} />
      <circle cx="68" cy="34" r="13" fill="#4ade80" {...ol} />
      <circle cx="32" cy="34" r="8" fill="#fff" />
      <circle cx="68" cy="34" r="8" fill="#fff" />
      <Eye x={33} y={35} r={4.5} />
      <Eye x={69} y={35} r={4.5} />
      <Smile x={50} y={62} w={28} />
      <Cheek x={24} y={64} r={5} />
      <Cheek x={76} y={64} r={5} />
      <ellipse cx="50" cy="78" rx="18" ry="8" fill="#bbf7d0" />
    </>
  ),
};
