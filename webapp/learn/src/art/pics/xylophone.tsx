import type { PicSvg } from "./types";
import { INK, ol } from "../parts";

const BARS = ["#ef4444", "#fb923c", "#facc15", "#4ade80", "#3b82f6", "#a855f7"];

export const pic: PicSvg = {
  id: "xylophone",
  Svg: () => (
    <>
      <path d="M10 40l80 8M10 76l80-8" stroke="#a16207" strokeWidth="5" strokeLinecap="round" />
      {BARS.map((c, i) => {
        const x = 14 + i * 13;
        const h = 46 - i * 4;
        return <rect key={c} x={x} y={58 - h / 2} width="10" height={h} rx="3" fill={c} {...ol} />;
      })}
      <path d="M62 14l14 24M84 10l-2 26" stroke="#a16207" strokeWidth="4" strokeLinecap="round" />
      <circle cx="78" cy="40" r="5" fill="#ef4444" stroke={INK} strokeWidth="2.5" />
      <circle cx="82" cy="38" r="5" fill="#3b82f6" stroke={INK} strokeWidth="2.5" />
    </>
  ),
};
