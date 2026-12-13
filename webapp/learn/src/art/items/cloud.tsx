import type { ItemDef } from "../types";
import { Cheek, Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "cloud", label: "cloud", category: "nature", color: "white",
  Svg: () => (
    <>
      <path d="M20 74c-12 0-16-16-6-22-2-14 14-22 24-14 4-14 26-16 32-2 12-4 24 8 18 20 8 4 6 18-4 18z" fill="#fff" {...ol} />
      <Eye x={40} y={56} r={4} />
      <Eye x={60} y={56} r={4} />
      <Smile x={50} y={64} w={8} />
      <Cheek x={32} y={64} />
      <Cheek x={68} y={64} />
    </>
  ),
};
