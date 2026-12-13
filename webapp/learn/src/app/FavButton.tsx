import { useProgress } from "../shared/ProgressContext";
import { UiIcon } from "../art/soft3d/UiIcon";
import { sounds } from "../shared/sounds";

/** A heart. Tap it to add the game to Favourites. Tap again to take it off. */
export function FavButton({ gameId, title, className = "" }: { gameId: string; title: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useProgress();
  const on = isFavorite(gameId);
  return (
    <button
      type="button"
      className={`fav-btn ${on ? "on" : ""} ${className}`}
      aria-pressed={on}
      aria-label={on ? `Take ${title} off Favourites` : `Add ${title} to Favourites`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        sounds[on ? "tap" : "pop"]();
        toggleFavorite(gameId);
      }}
    >
      <UiIcon name={on ? "heart" : "heart-off"} size="100%" />
    </button>
  );
}
