import type { PicSvg } from "./types";
import { Eye, INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "ostrich",
  Svg: () => (
    <>
      <path d="M44 74l-6 20M58 74l6 20" stroke="#f9a8d4" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 94h10M60 94h10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M22 58c0-14 14-20 30-20s30 8 26 22c-2 10-14 16-28 16S22 70 22 58z" fill="#27272a" {...ol} />
      <path d="M28 50c-8-4-12 2-8 8M24 62c-8 0-8 8 0 8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M66 44c0-12 0-22 2-30" fill="none" stroke="#f9a8d4" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="70" cy="12" rx="9" ry="8" fill="#f9a8d4" {...ol} />
      <path d="M78 12l10 3-10 3" fill="#fb923c" {...ol} />
      <Eye x={72} y={10} r={2.6} />
    </>
  ),
};
