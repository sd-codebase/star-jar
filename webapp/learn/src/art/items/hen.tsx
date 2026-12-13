import type { ItemDef } from "../types";
import { Cheek, Eye, ol } from "../parts";

export const item: ItemDef = {
  id: "hen", label: "hen", category: "animal", color: "white",
  Svg: () => (
    <>
      <path d="M40 84v10M56 84v10M34 94h12M50 94h12" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 20c0-8 8-10 10-4 2-8 10-8 10 0 4-6 10-2 8 4" fill="#ef4444" {...ol} />
      <path d="M26 40c0-14 10-22 22-22s20 10 20 24c8-6 16-10 22-6-2 26-16 50-42 50S20 66 26 40z" fill="#fff" {...ol} />
      <path d="M22 40l-12 4 12 6z" fill="#facc15" {...ol} />
      <path d="M28 50c4 4 2 10-4 10" fill="#ef4444" {...ol} />
      <Eye x={38} y={36} r={4} />
      <Cheek x={44} y={46} />
      <path d="M48 60c10 2 18 0 24-8-2 12-12 18-24 16z" fill="#e5e7eb" {...ol} />
    </>
  ),
};
