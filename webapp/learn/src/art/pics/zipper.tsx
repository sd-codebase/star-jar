import type { PicSvg } from "./types";
import { INK, ol } from "../parts";

export const pic: PicSvg = {
  id: "zipper",
  Svg: () => (
    <>
      <rect x="22" y="6" width="56" height="88" rx="6" fill="#3b82f6" {...ol} />
      <path d="M50 52v42" stroke="#1d4ed8" strokeWidth="4" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x="44" y={10 + i * 4} width="6" height="2.5" fill="#d4d4d8" />
          <rect x="50" y={12 + i * 4} width="6" height="2.5" fill="#d4d4d8" />
        </g>
      ))}
      <path d="M44 50l-4 4v6l4 2M56 50l4 4v6l-4 2" fill="none" stroke="#d4d4d8" strokeWidth="3" />
      <rect x="42" y="48" width="16" height="12" rx="3" fill="#facc15" {...ol} />
      <path d="M50 60v14" stroke={INK} strokeWidth="3" />
      <rect x="44" y="70" width="12" height="16" rx="5" fill="#facc15" {...ol} />
    </>
  ),
};
