import type { PicSvg } from "./types";

// Every file in this folder that exports `pic` shows up here.
const modules = import.meta.glob<{ pic: PicSvg }>("./*.tsx", { eager: true });

export const PIC_SVGS: Record<string, PicSvg> = {};
for (const m of Object.values(modules)) {
  if (m.pic) PIC_SVGS[m.pic.id] = m.pic;
}
