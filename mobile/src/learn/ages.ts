/**
 * Which games each age sees. A game lists the age groups it suits, from the server ("/api/games",
 * so it can change with no release) or, before that has ever loaded, from the list packed in the app
 * (game-ages.json). A game that is listed nowhere is shown to every group.
 */
import { Directory, File, Paths } from "expo-file-system";
import { create } from "zustand";
import { API_URL } from "@/lib/api";
import { useStore } from "@/lib/store";
import DEFAULTS from "./game-ages.json";
import { ACTIVITIES, type Activity } from "./registry";
import { useChild } from "./store";

export type Band = "3-5" | "6-7" | "8-9" | "10+";
export const BANDS: Band[] = ["3-5", "6-7", "8-9", "10+"];
export const BAND_LABEL: Record<Band, string> = { "3-5": "Ages 3–5", "6-7": "Ages 6–7", "8-9": "Ages 8–9", "10+": "Ages 10+" };

export function bandOf(birthdate: string, today = new Date()): Band {
  const [y, m, d] = birthdate.split("-").map(Number);
  const age = today.getFullYear() - y - (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d) ? 1 : 0);
  return age < 6 ? "3-5" : age < 8 ? "6-7" : age < 10 ? "8-9" : "10+";
}

type Ages = Record<string, string[]>;
const file = new File(new Directory(Paths.document, "learn"), "game-ages.json");

function load(): Ages {
  try {
    return file.exists ? { ...(DEFAULTS as Ages), ...(JSON.parse(file.textSync()) as Ages) } : (DEFAULTS as Ages);
  } catch {
    return DEFAULTS as Ages;
  }
}

const useAges = create<{ ages: Ages }>(() => ({ ages: load() }));

/** Fetches the age groups of every game. Quiet: with no internet the last list (or the packed one) stays. */
export async function syncGameAges(): Promise<void> {
  try {
    const res = await fetch(`${API_URL}/api/games`, { headers: { Accept: "application/json" } });
    if (!res.ok) return;
    const { games } = (await res.json()) as { games?: Ages };
    if (!games || typeof games !== "object") return;
    file.parentDirectory.create({ idempotent: true, intermediates: true });
    file.write(JSON.stringify(games));
    useAges.setState({ ages: { ...(DEFAULTS as Ages), ...games } });
  } catch {
    /* offline */
  }
}

/** The age group of whoever is playing; null when their birthday is not known (they see everything). */
export function useBand(): Band | null {
  const id = useChild().id;
  return useStore((s) => {
    const kid = s.data?.kids.find((k) => `sj-${k.id}` === id);
    return kid?.birthdate ? bandOf(kid.birthdate) : null;
  });
}

/** Every game in the app. */
export const useAllActivities = (): Activity[] => ACTIVITIES;

/** The games for the child who is playing. */
export function useActivities(): Activity[] {
  const band = useBand();
  const ages = useAges((s) => s.ages);
  return band ? ACTIVITIES.filter((a) => ages[a.id]?.includes(band) ?? true) : ACTIVITIES;
}
