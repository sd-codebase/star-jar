import type { ItemDef } from "../types";
import { Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "crab", label: "crab", category: "sea", color: "red",
  Svg: () => (
    <>
      <path d="M24 64l-14 8M24 72l-12 12M76 64l14 8M76 72l12 12" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M26 50L16 30M74 50l10-20" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M8 22c0-10 14-14 18-4l-8 4 8 6c-6 8-18 4-18-6zM92 22c0-10-14-14-18-4l8 4-8 6c6 8 18 4 18-6z" fill="#ef4444" {...ol} />
      <ellipse cx="50" cy="64" rx="30" ry="22" fill="#ef4444" {...ol} />
      <path d="M40 46V36M60 46V36" stroke={INK} strokeWidth="3" />
      <circle cx="40" cy="34" r="7" fill="#fff" {...ol} />
      <circle cx="60" cy="34" r="7" fill="#fff" {...ol} />
      <Eye x={40} y={35} r={3.5} />
      <Eye x={60} y={35} r={3.5} />
      <Smile x={50} y={64} w={14} />
    </>
  ),
};
