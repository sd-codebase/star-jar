import type { FC } from "react";
import { Pic } from "../Pic";
import "./game-icons.css";

/**
 * Hand-drawn SVG icons for the games and the 8 group tiles.
 * Each file in this folder exports ICONS: { [gameId]: a component that draws inside a 100 x 100 box }.
 * categories.tsx exports CATEGORY_ICONS the same way, keyed by group id.
 */
type IconSet = Record<string, FC>;
const files = import.meta.glob<{ ICONS?: IconSet; CATEGORY_ICONS?: IconSet }>(["./*.tsx", "!./index.tsx"], { eager: true });
export const GAME_ICONS: IconSet = Object.assign({}, ...Object.values(files).map((m) => m.ICONS ?? {}));
export const GROUP_ICONS: IconSet = Object.assign({}, ...Object.values(files).map((m) => m.CATEGORY_ICONS ?? {}));

/** The icon for a game. Falls back to the old emoji picture if no SVG is drawn yet. */
export function GameIcon({ id, fallback, className = "" }: { id: string; fallback: string; className?: string }) {
  const Icon = GAME_ICONS[id];
  if (!Icon) return <Pic id={fallback} preferArt size="70%" decorative />;
  return (
    <svg viewBox="0 0 100 100" className={`game-icon ${className}`} aria-hidden="true">
      <Icon />
    </svg>
  );
}

/** The big picture on a group tile. */
export function GroupIcon({ id, className = "" }: { id: string; className?: string }) {
  const Icon = GROUP_ICONS[id];
  return (
    <svg viewBox="0 0 100 100" className={`group-icon ${className}`} aria-hidden="true">
      {Icon ? <Icon /> : <circle cx="50" cy="50" r="40" fill="#fff" opacity="0.5" />}
    </svg>
  );
}
