import type { ItemDef } from "../types";
import { ol } from "../parts";

export const item: ItemDef = {
  id: "broccoli", label: "broccoli", category: "veg", color: "green",
  Svg: () => (
    <>
      <path d="M40 52l-6 38h32l-6-38z" fill="#bbf7d0" {...ol} />
      <path d="M50 56v30M44 60l-4 10M56 60l4 10" stroke="#86efac" strokeWidth="3" strokeLinecap="round" />
      {[[28,40],[42,28],[58,28],[72,40],[50,44],[34,54],[66,54]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="16" fill="#16a34a" {...ol} />
      ))}
      <circle cx="50" cy="38" r="14" fill="#16a34a" />
      <circle cx="40" cy="26" r="3" fill="#4ade80" />
      <circle cx="62" cy="34" r="3" fill="#4ade80" />
      <circle cx="30" cy="44" r="3" fill="#4ade80" />
    </>
  ),
};
