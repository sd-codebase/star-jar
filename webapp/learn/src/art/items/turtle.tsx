import type { ItemDef } from "../types";
import { Eye, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "turtle", label: "turtle", category: "animal", color: "green",
  Svg: () => (
    <>
      <ellipse cx="28" cy="76" rx="8" ry="10" fill="#86efac" {...ol} />
      <ellipse cx="66" cy="76" rx="8" ry="10" fill="#86efac" {...ol} />
      <path d="M86 66l10 4-10 4z" fill="#86efac" {...ol} />
      <circle cx="84" cy="48" r="14" fill="#86efac" {...ol} />
      <path d="M10 68c0-24 16-40 38-40s38 16 38 40z" fill="#16a34a" {...ol} />
      <path d="M48 28v40M30 36l6 32M66 36l-6 32M14 54h68" fill="none" stroke="#14532d" strokeWidth="3" />
      <path d="M8 68h82" {...ol} />
      <Eye x={88} y={44} r={3.5} />
      <Smile x={88} y={52} w={6} />
    </>
  ),
};
