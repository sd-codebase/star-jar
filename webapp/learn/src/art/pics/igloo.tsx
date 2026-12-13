import type { PicSvg } from "./types";
import { INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "igloo",
  Svg: () => (
    <>
      <path d="M8 80a42 42 0 0 1 84 0z" fill="#e0f2fe" {...ol} />
      <path d="M14 62h72M24 46h52M38 34h24M8 80h84" fill="none" stroke="#7dd3fc" strokeWidth="3" />
      <path d="M30 62v18M50 46v16M70 62v18M40 34v12M62 34v12" fill="none" stroke="#7dd3fc" strokeWidth="3" />
      <path d="M38 80a12 14 0 0 1 24 0z" fill={INK} />
      <path d="M4 82h92" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
