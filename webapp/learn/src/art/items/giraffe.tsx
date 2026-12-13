import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "giraffe", label: "giraffe", category: "animal", color: "yellow",
  Svg: () => (
    <>
      <path d="M40 18V6M60 18V6" stroke={INK} strokeWidth="3" />
      <circle cx="40" cy="6" r="4" fill="#a16207" />
      <circle cx="60" cy="6" r="4" fill="#a16207" />
      <path d="M28 22l-10-4 8 12M72 22l10-4-8 12" fill="#facc15" {...ol} />
      <path d="M40 56h20v40H40z" fill="#facc15" {...ol} />
      <circle cx="46" cy="68" r="4" fill="#c2733a" />
      <circle cx="55" cy="82" r="4" fill="#c2733a" />
      <ellipse cx="50" cy="34" rx="24" ry="22" fill="#facc15" {...ol} />
      <circle cx="36" cy="22" r="4" fill="#c2733a" />
      <circle cx="66" cy="24" r="3" fill="#c2733a" />
      <ellipse cx="50" cy="46" rx="16" ry="10" fill="#fde68a" {...ol} />
      <Eye x={40} y={32} r={4.5} />
      <Eye x={60} y={32} r={4.5} />
      <circle cx="45" cy="46" r="2" fill={INK} />
      <circle cx="55" cy="46" r="2" fill={INK} />
    </>
  ),
};
