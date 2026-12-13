import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { GameResult, Progress } from "./api-types";
import { applyFavorites, applyResult, toggleFavorite } from "./progress-merge";
import { loadProgress, saveProgress } from "./offline-store";

type ProgressApi = {
  progress: Progress;
  record: (r: GameResult) => void;
  /** Game ids with a heart, newest first. */
  favorites: string[];
  isFavorite: (gameId: string) => boolean;
  toggleFavorite: (gameId: string) => void;
};

const Ctx = createContext<ProgressApi | null>(null);

/** Holds one child's stars. They are saved on this device, under that child's id, after every change. */
export function ProgressProvider({ childId, children }: { childId: string; children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress(childId));
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const commit = useCallback((next: Progress) => {
    progressRef.current = next;
    saveProgress(childId, next);
    setProgress(next);
  }, [childId]);

  const record = useCallback((r: GameResult) => commit(applyResult(progressRef.current, r)), [commit]);

  const favorites = useMemo(() => progress.favorites ?? [], [progress.favorites]);
  const isFavorite = useCallback((gameId: string) => favorites.includes(gameId), [favorites]);
  const toggle = useCallback(
    (gameId: string) => {
      const p = progressRef.current;
      commit(applyFavorites(p, toggleFavorite(p.favorites ?? [], gameId)));
    },
    [commit],
  );

  const value = useMemo(
    () => ({ progress, record, favorites, isFavorite, toggleFavorite: toggle }),
    [progress, record, favorites, isFavorite, toggle],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressApi {
  const v = useContext(Ctx);
  if (!v) throw new Error("useProgress must be inside ProgressProvider");
  return v;
}
