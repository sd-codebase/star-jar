import type { PicSvg } from "./types";
import { Eye, INK, Smile, ol } from "../parts";

export const pic: PicSvg = {
  id: "donkey",
  Svg: () => (
    <>
      <path d="M34 34c-6-14-6-26 0-30 6 6 8 18 8 28M66 34c6-14 6-26 0-30-6 6-8 18-8 28" fill="#a1a1aa" {...ol} />
      <path d="M36 30c-2-8-2-14 0-18M64 30c2-8 2-14 0-18" stroke="#f9a8d4" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="50" cy="52" rx="24" ry="24" fill="#a1a1aa" {...ol} />
      <path d="M44 28c2-6 10-6 12 0" fill="#3f3f46" />
      <Eye x={40} y={48} r={4.5} />
      <Eye x={60} y={48} r={4.5} />
      <ellipse cx="50" cy="74" rx="18" ry="14" fill="#e4e4e7" {...ol} />
      <ellipse cx="43" cy="72" rx="2.5" ry="3.5" fill={INK} />
      <ellipse cx="57" cy="72" rx="2.5" ry="3.5" fill={INK} />
      <Smile x={50} y={81} w={10} />
    </>
  ),
};
