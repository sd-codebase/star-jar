import type { ItemDef } from "../types";
import { Cheek, Eye, INK, Smile, ol } from "../parts";

export const item: ItemDef = {
  id: "lion", label: "lion", category: "animal", color: "orange",
  Svg: () => (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="50" cy="14" r="13" fill="#ea580c" transform={`rotate(${i * 30} 50 50)`} {...ol} />
      ))}
      <circle cx="50" cy="50" r="28" fill="#facc15" {...ol} />
      <circle cx="30" cy="30" r="7" fill="#facc15" {...ol} />
      <circle cx="70" cy="30" r="7" fill="#facc15" {...ol} />
      <Eye x={40} y={46} r={4.5} />
      <Eye x={60} y={46} r={4.5} />
      <path d="M45 56h10l-5 5z" fill={INK} />
      <Smile x={50} y={64} w={12} />
      <Cheek x={34} y={58} />
      <Cheek x={66} y={58} />
    </>
  ),
};
