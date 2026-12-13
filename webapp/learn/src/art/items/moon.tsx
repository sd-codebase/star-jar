import type { ItemDef } from "../types";
import { Cheek, INK, ol } from "../parts";

export const item: ItemDef = {
  id: "moon", label: "moon", category: "nature", color: "yellow",
  Svg: () => (
    <>
      <path d="M60 8C36 10 18 30 18 54s20 40 42 40c14 0 24-6 30-14-26 4-46-14-46-38 0-14 6-26 16-34z" fill="#fde047" {...ol} />
      <path d="M40 50q4 4 8 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M44 64q6 4 12-2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Cheek x={38} y={60} />
      <path d="M80 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#facc15" />
    </>
  ),
};
