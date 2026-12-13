import type { PicSvg } from "./types";
import { Eye, INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "goose",
  Svg: () => (
    <>
      <path d="M42 82l-4 10M56 82l2 10" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 94h10M54 94h10" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
      <path d="M14 56c0-6 6-10 12-8 10 4 18 6 30 6 14 0 22 8 22 18 0 10-12 14-28 14-22 0-36-14-36-30z" fill="#fff" {...ol} />
      <path d="M32 62c8 8 20 10 30 6" fill="none" stroke="#d4d4d8" strokeWidth="4" strokeLinecap="round" />
      <path d="M70 56c0-16-2-30 0-38" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <path d="M70 56c0-16-2-30 0-38" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="72" cy="14" rx="9" ry="8" fill="#fff" {...ol} />
      <path d="M80 12l12 4-12 4" fill="#fb923c" {...ol} />
      <Eye x={74} y={12} r={2.6} />
    </>
  ),
};
