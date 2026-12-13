import type { ItemDef } from "../types";
import { Eye, INK } from "../parts";

export const item: ItemDef = {
  id: "spider", label: "spider", category: "bug", color: "black",
  Svg: () => (
    <>
      <path d="M50 4v30" stroke="#a1a1aa" strokeWidth="2" />
      {[-1, 1].map((s) =>
        [0, 1, 2, 3].map((i) => (
          <path key={`${s}${i}`} d={`M50 ${54 + i * 5}l${s * 22} ${-14 + i * 10}l${s * 12} ${10 + i * 4}`} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        )),
      )}
      <circle cx="50" cy="62" r="20" fill="#3f3f46" stroke={INK} strokeWidth={3} />
      <circle cx="50" cy="40" r="12" fill="#3f3f46" stroke={INK} strokeWidth={3} />
      <circle cx="44" cy="58" r="6" fill="#fff" />
      <circle cx="56" cy="58" r="6" fill="#fff" />
      <Eye x={44} y={59} r={3} />
      <Eye x={56} y={59} r={3} />
      <path d="M43 70q7 6 14 0" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
};
