import type { PicSvg } from "./types";
import { Eye, INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "walrus",
  Svg: () => (
    <>
      <path d="M14 88c-4-30 8-62 36-62s40 32 36 62z" fill="#b45309" {...ol} />
      <path d="M8 88c6-8 14-8 18 0M74 88c4-8 12-8 18 0" fill="#92400e" {...ol} />
      <Eye x={40} y={42} r={4} />
      <Eye x={60} y={42} r={4} />
      <ellipse cx="42" cy="56" rx="10" ry="8" fill="#fcd34d" {...ol} />
      <ellipse cx="58" cy="56" rx="10" ry="8" fill="#fcd34d" {...ol} />
      <ellipse cx="50" cy="50" rx="4" ry="3" fill={INK} />
      <path d="M42 62c-1 10 0 18 2 22l3-22M58 62c1 10 0 18-2 22l-3-22" fill="#fff" {...ol} />
    </>
  ),
};
