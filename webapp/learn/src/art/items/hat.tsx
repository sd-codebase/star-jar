import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "hat", label: "hat", category: "thing", color: "blue",
  Svg: () => (
    <>
      <ellipse cx="50" cy="70" rx="44" ry="14" fill="#3b82f6" {...ol} />
      <path d="M24 68V40c0-14 12-20 26-20s26 6 26 20v28c-14 6-38 6-52 0z" fill="#3b82f6" {...ol} />
      <path d="M24 56c14 6 38 6 52 0v10c-14 6-38 6-52 0z" fill="#facc15" {...ol} />
    </>
  ),
};
