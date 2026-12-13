import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "grapes", label: "grapes", category: "fruit", color: "purple",
  Svg: () => (
    <>
      <path d="M50 22c0-8 4-12 8-14" fill="none" stroke="#713f12" strokeWidth="4" strokeLinecap="round" />
      <path d="M54 18c8-8 22-6 26 0-8 8-20 8-26 0z" fill="#4ade80" {...ol} />
      {[[38,30],[62,30],[50,32],[30,46],[50,48],[70,46],[40,62],[60,62],[50,78]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="#a855f7" {...ol} />
          <circle cx={x - 4} cy={y - 4} r="3" fill="#fff" opacity=".5" />
        </g>
      ))}
    </>
  ),
};
