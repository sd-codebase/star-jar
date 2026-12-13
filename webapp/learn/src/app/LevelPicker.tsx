import { Link, useParams } from "react-router";
import { findGame } from "../games/registry";
import { useProgress } from "../shared/ProgressContext";
import { MAX_LEVEL } from "../shared/progress-merge";
import { GameIcon } from "../art/game-icons";
import { NotFound } from "./NotFound";
import { SoundToggle } from "./SoundToggle";
import { UiIcon } from "../art/soft3d/UiIcon";
import { FavButton } from "./FavButton";

export function LevelPicker() {
  const { gameId } = useParams();
  const game = findGame(gameId);
  const { progress } = useProgress();

  if (!game) return <NotFound />;
  const stars = progress.games[game.id]?.levels ?? {};

  return (
    <div className="page">
      <header className="page-bar">
        <Link to={`/group/${game.group}`} className="icon-btn" aria-label="Back to the games">
          <UiIcon name="back" />
        </Link>
        <h1 className="page-title">
          <span className="title-icon">
            <GameIcon id={game.id} fallback={game.icon} className="full" />
          </span>
          {game.title}
        </h1>
        <div className="bar-actions">
          <FavButton gameId={game.id} title={game.title} className="icon-btn" />
          <SoundToggle />
        </div>
      </header>

      <Link to={`/game/${game.id}/surprise`} className="surprise-btn">
        <span className="gift"><UiIcon name="gift" /></span>
        <span>Surprise me!</span>
      </Link>

      <div className="level-grid">
        {Array.from({ length: MAX_LEVEL }, (_, i) => i + 1).map((n) => {
          const s = stars[String(n)] ?? 0;
          return (
            <Link key={n} to={`/game/${game.id}/${n}`} className={`level-btn ${s ? "done" : ""}`} aria-label={`Level ${n}, ${s} stars`}>
              <span className="num">{n}</span>
              <span className="mini-stars">
                {[1, 2, 3].map((k) => (
                  <span key={k} className={k <= s ? "on" : ""}>★</span>
                ))}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
