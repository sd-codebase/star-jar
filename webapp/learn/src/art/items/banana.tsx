import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "banana", label: "banana", category: "fruit", color: "yellow",
  Svg: () => (
    <>
      <path d="M78 18c4 30-10 62-46 66-8 1-14-2-16-6 30-2 46-28 46-58z" fill="#facc15" {...ol} />
      <path d="M62 20l6-6 10 4" fill="#a16207" {...ol} />
      <path d="M30 76c20-4 34-22 38-46" fill="none" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};
