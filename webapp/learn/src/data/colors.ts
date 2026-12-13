export const COLORS = {
  red: "#ef4444",
  orange: "#fb923c",
  yellow: "#facc15",
  green: "#4ade80",
  blue: "#3b82f6",
  purple: "#a855f7",
  pink: "#f472b6",
  brown: "#a16207",
  black: "#27272a",
  white: "#ffffff",
  grey: "#a1a1aa",
} as const;

export type ColorName = keyof typeof COLORS;

/** Colours a child learns first. White and black are left out of most games. */
export const MAIN_COLORS: ColorName[] = ["red", "orange", "yellow", "green", "blue", "purple", "pink", "brown"];

/** Darker shade for outlines and shadows inside pictures. */
export const SHADE: Record<ColorName, string> = {
  red: "#b91c1c",
  orange: "#ea580c",
  yellow: "#ca8a04",
  green: "#16a34a",
  blue: "#1d4ed8",
  purple: "#7e22ce",
  pink: "#db2777",
  brown: "#713f12",
  black: "#09090b",
  white: "#d4d4d8",
  grey: "#71717a",
};
