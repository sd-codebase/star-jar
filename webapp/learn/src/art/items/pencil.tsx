import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "pencil", label: "pencil", category: "thing", color: "yellow",
  Svg: () => (
    <>
      <g transform="rotate(-45 50 50)">
        <rect x="8" y="40" width="14" height="20" rx="4" fill="#f9a8d4" {...ol} />
        <rect x="20" y="40" width="8" height="20" fill="#d4d4d8" {...ol} />
        <rect x="28" y="40" width="46" height="20" fill="#facc15" {...ol} />
        <path d="M28 50h46" stroke="#ca8a04" strokeWidth="2" />
        <path d="M74 40l20 10-20 10z" fill="#fde68a" {...ol} />
        <path d="M88 47l6 3-6 3z" fill={INK} />
      </g>
    </>
  ),
};
