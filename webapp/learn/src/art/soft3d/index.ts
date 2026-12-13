import type { FC } from "react";

/** Every file in ./pics exports DRAWINGS: { [pictureId]: component drawn in a 100 x 100 box }. */
const files = import.meta.glob<{ DRAWINGS?: Record<string, FC> }>("./pics/*.tsx", { eager: true });
export const SOFT3D: Record<string, FC> = Object.assign({}, ...Object.values(files).map((m) => m.DRAWINGS ?? {}));
