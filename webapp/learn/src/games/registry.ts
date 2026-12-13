import type { GameDef } from "./types";

// Every folder in src/games with an index.ts that exports `game` shows up here.
const modules = import.meta.glob<{ game: GameDef }>("./*/index.ts", { eager: true });

export const GAMES: GameDef[] = Object.values(modules)
  .map((m) => m.game)
  .filter(Boolean)
  .sort((a, b) => a.order - b.order);

export function findGame(id: string | undefined): GameDef | undefined {
  return GAMES.find((g) => g.id === id);
}
