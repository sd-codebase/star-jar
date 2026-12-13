import type { ItemDef } from "../types";
import { INK, ol } from "../parts";

export const item: ItemDef = {
  id: "umbrella", label: "umbrella", category: "thing",
  Svg: () => (
    <>
      <path d="M50 50v34c0 8-12 8-12 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M6 52C8 26 28 10 50 10s42 16 44 42c-6-6-12-6-18 0-6-6-14-6-20 0-6-6-14-6-20 0-6-6-12-6-18 0-6-6-12-6-12 0z" fill="#f472b6" {...ol} />
      <path d="M50 10c-12 10-16 26-16 42M50 10c12 10 16 26 16 42" fill="none" stroke={INK} strokeWidth="2.5" />
      <path d="M50 10c-6 12-8 26-8 42h16c0-16-2-30-8-42z" fill="#facc15" opacity=".8" />
      <path d="M50 10V4" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};
