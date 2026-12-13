import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "watermelon", label: "watermelon", category: "fruit",
  Svg: () => (
    <>
      <path d="M6 34h88c0 28-20 50-44 50S6 62 6 34z" fill="#16a34a" {...ol} />
      <path d="M14 34h72c0 22-16 40-36 40S14 56 14 34z" fill="#ef4444" />
      <path d="M14 34h72" {...ol} />
      {[[30,44],[44,52],[58,46],[70,42],[38,62],[56,62],[50,40]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.2" ry="3.5" fill={INK} />
      ))}
    </>
  ),
};
