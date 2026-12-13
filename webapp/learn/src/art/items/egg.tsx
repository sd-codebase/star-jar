import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "egg", label: "egg", category: "food", color: "white",
  Svg: () => (
    <>
      <path d="M50 8c18 0 32 30 32 52s-14 32-32 32-32-10-32-32S32 8 50 8z" fill="#fff" {...ol} />
      <Eye x={42} y={56} r={4} />
      <Eye x={58} y={56} r={4} />
      <Smile x={50} y={66} w={8} />
      <Cheek x={36} y={66} />
      <Cheek x={64} y={66} />
      <ellipse cx="38" cy="32" rx="5" ry="9" fill="#e5e7eb" transform="rotate(20 38 32)" />
    </>
  ),
};
