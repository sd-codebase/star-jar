import type { ItemDef } from "../types";
import { Cheek, Eye, ol } from "../parts";

export const item: ItemDef = {
  id: "bird", label: "bird", category: "animal", color: "blue",
  Svg: () => (
    <>
      <path d="M44 84v10M56 84v10" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 52l18-10-4 20z" fill="#3b82f6" {...ol} />
      <ellipse cx="50" cy="56" rx="32" ry="30" fill="#60a5fa" {...ol} />
      <ellipse cx="50" cy="66" rx="20" ry="16" fill="#dbeafe" />
      <path d="M56 50c14-2 22 8 18 18-10 0-18-8-18-18z" fill="#3b82f6" {...ol} />
      <path d="M40 22c0-8 8-10 10-4" fill="none" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
      <Eye x={36} y={46} r={4.5} />
      <path d="M16 52l-10 4 10 4z" fill="#facc15" {...ol} strokeWidth={2} />
      <Cheek x={28} y={58} />
    </>
  ),
};
