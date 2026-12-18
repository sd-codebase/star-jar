import { File, Paths } from "expo-file-system";
import { create } from "zustand";
import { useStore } from "@/lib/store";

export type ThemeName = "candy" | "ocean" | "space";
export type Theme = {
  name: ThemeName;
  label: string;
  hint: string;
  dark: boolean;
  bg: string;
  card: string;
  ink: string;
  soft: string;
  main: string;
  onMain: string;
  line: string;
  sun: string;
  onSun: string;
  accents: [string, string, string, string];
};

export const THEMES: Record<ThemeName, Theme> = {
  candy: { name: "candy", label: "Candy Pop", hint: "Sweet and bright", dark: false, bg: "#FFEAF4", card: "#FFFFFF", ink: "#3D1248", soft: "#6E4A72", main: "#B8257F", onMain: "#FFFFFF", line: "#F3B6D6", sun: "#FFD23F", onSun: "#2A1C00", accents: ["#B8257F", "#6B3FD4", "#0B7A75", "#B85200"] },
  ocean: { name: "ocean", label: "Ocean Splash", hint: "Waves and bubbles", dark: false, bg: "#E3F6FB", card: "#FFFFFF", ink: "#06324A", soft: "#3D6478", main: "#046C8E", onMain: "#FFFFFF", line: "#B9E4F0", sun: "#FFC857", onSun: "#2A1C00", accents: ["#C2412D", "#046C8E", "#2F6B3A", "#4B47B5"] },
  space: { name: "space", label: "Space Night", hint: "Stars and rockets", dark: true, bg: "#141A3D", card: "#232B5C", ink: "#FFFFFF", soft: "#B9C1EE", main: "#FFD54A", onMain: "#2A1C00", line: "#46528F", sun: "#FFD54A", onSun: "#2A1C00", accents: ["#5BE0FF", "#FF8AD1", "#8CF08C", "#FFB45B"] },
};

/** Each child picks their own; "" is the choice for pages with no child (home, parent zone). */
const file = new File(Paths.document, "theme.json");
function load(): Record<string, ThemeName> {
  try {
    return file.exists ? JSON.parse(file.textSync()) : {};
  } catch {
    return {};
  }
}

const useChoices = create<{ picked: Record<string, ThemeName> }>(() => ({ picked: load() }));

export function setTheme(kidId: string, name: ThemeName) {
  const picked = { ...useChoices.getState().picked, [kidId]: name };
  useChoices.setState({ picked });
  try {
    file.write(JSON.stringify(picked));
  } catch {
    // No room: kept for this visit.
  }
}

/** The theme of the child who is in, or the app's own when no child is. */
export function useTheme(): Theme {
  const kid = useStore((s) => s.activeKidId) ?? "";
  const picked = useChoices((s) => s.picked);
  return THEMES[picked[kid] ?? picked[""] ?? "candy"] ?? THEMES.candy;
}

export const exportThemes = () => useChoices.getState().picked;

export function importThemes(picked: Record<string, ThemeName> | undefined) {
  if (!picked || typeof picked !== "object") return;
  const ok = Object.fromEntries(Object.entries(picked).filter(([, v]) => v in THEMES)) as Record<string, ThemeName>;
  useChoices.setState({ picked: ok });
  try {
    file.write(JSON.stringify(ok));
  } catch {
    // No room: kept for this visit.
  }
}
