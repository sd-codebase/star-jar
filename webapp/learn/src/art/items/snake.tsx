import type { ItemDef } from "../types";
import { Eye, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "snake", label: "snake", category: "animal", color: "green",
  Svg: () => (
    <>
      <path d="M14 82c10 8 30 8 36-2 6-10-8-18-4-28 4-8 18-8 22-2" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
      <path d="M14 82c10 8 30 8 36-2 6-10-8-18-4-28 4-8 18-8 22-2" fill="none" stroke="#4ade80" strokeWidth="11" strokeLinecap="round" />
      <path d="M26 86l2 2M40 82l2 2M48 64l2 2M52 52l2 2" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="72" cy="40" rx="18" ry="14" fill="#4ade80" {...ol} />
      <Eye x={68} y={36} r={4} />
      <Eye x={80} y={36} r={4} />
      <path d="M88 46l6 2M94 48l2-4M94 48l2 4" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
};
