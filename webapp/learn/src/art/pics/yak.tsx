import type { PicSvg } from "./types";
import { Eye, INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "yak",
  Svg: () => (
    <>
      <path d="M30 30c-10-2-18-10-16-20M70 30c10-2 18-10 16-20" fill="none" stroke="#f5f5f4" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 30c-10-2-18-10-16-20M70 30c10-2 18-10 16-20" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M18 50c0-22 14-30 32-30s32 8 32 30c0 14-6 30-10 38H28c-4-8-10-24-10-38z" fill="#78350f" {...ol} />
      <path d="M26 74l-4 16M36 78l-2 12M64 78l2 12M74 74l4 16" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 40c6-10 34-10 40 0" fill="none" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />
      <Eye x={40} y={48} r={4} />
      <Eye x={60} y={48} r={4} />
      <ellipse cx="50" cy="66" rx="13" ry="9" fill="#d6d3d1" {...ol} />
      <ellipse cx="45" cy="65" rx="2" ry="3" fill={INK} />
      <ellipse cx="55" cy="65" rx="2" ry="3" fill={INK} />
    </>
  ),
};
