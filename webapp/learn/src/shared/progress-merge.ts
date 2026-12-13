import type { FavoritesUpdate, GameResult, Progress } from "./api-types";

export const MAX_LEVEL = 10;

export function emptyProgress(): Progress {
  return { games: {}, favorites: [], updatedAt: new Date(0).toISOString() };
}

/** Is this a result we accept? Game ids are short kebab-case names. */
export function isValidResult(r: unknown): r is GameResult {
  if (!r || typeof r !== "object") return false;
  const x = r as Record<string, unknown>;
  if (typeof x.gameId !== "string" || !/^[a-z0-9-]{1,40}$/.test(x.gameId)) return false;
  if (x.level !== null && !(Number.isInteger(x.level) && (x.level as number) >= 1 && (x.level as number) <= MAX_LEVEL)) return false;
  return Number.isInteger(x.stars) && (x.stars as number) >= 1 && (x.stars as number) <= 3;
}

/** Adds one result. Keeps the best stars for each level. Does not change the input. */
export function applyResult(p: Progress, r: GameResult, now = new Date()): Progress {
  const game = p.games[r.gameId] ?? { levels: {}, surpriseWins: 0 };
  const next = { levels: { ...game.levels }, surpriseWins: game.surpriseWins };
  if (r.level === null) next.surpriseWins += 1;
  else next.levels[String(r.level)] = Math.max(next.levels[String(r.level)] ?? 0, r.stars);
  return { ...p, games: { ...p.games, [r.gameId]: next }, updatedAt: now.toISOString() };
}

/** The most favourites one child can keep. */
export const MAX_FAVORITES = 200;

/** Is this a favourites list we accept? Short kebab-case game ids, no repeats. */
export function isValidFavorites(b: unknown): b is FavoritesUpdate {
  if (!b || typeof b !== "object") return false;
  const list = (b as Record<string, unknown>).favorites;
  if (!Array.isArray(list) || list.length > MAX_FAVORITES) return false;
  if (!list.every((id) => typeof id === "string" && /^[a-z0-9-]{1,40}$/.test(id))) return false;
  return new Set(list).size === list.length;
}

/** Puts in a new favourites list. Does not change the input. */
export function applyFavorites(p: Progress, favorites: string[], now = new Date()): Progress {
  return { ...p, favorites: [...favorites], updatedAt: now.toISOString() };
}

/** Adds a game to the front of the list, or takes it out. */
export function toggleFavorite(list: string[], gameId: string): string[] {
  return list.includes(gameId) ? list.filter((x) => x !== gameId) : [gameId, ...list].slice(0, MAX_FAVORITES);
}

export function totalStars(p: Progress): number {
  let n = 0;
  for (const g of Object.values(p.games)) {
    for (const s of Object.values(g.levels)) n += s;
    n += g.surpriseWins;
  }
  return n;
}
