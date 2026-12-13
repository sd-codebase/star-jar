// Types for the stars and favourites saved on the device.

/** Stars for one game. levels[3] = best stars (1-3) on level 3. */
export type GameProgress = {
  levels: Record<string, number>;
  surpriseWins: number;
};

export type Progress = {
  games: Record<string, GameProgress>;
  /** Game ids the child marked with a heart, newest first. Old saves may not have it. */
  favorites?: string[];
  updatedAt: string;
};

/** A whole favourites list. */
export type FavoritesUpdate = { favorites: string[] };

export type GameResult = {
  gameId: string;
  /** 1-10 for a fixed level. null for a "Surprise me" game. */
  level: number | null;
  stars: number;
};
