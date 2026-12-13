import { Link, Navigate, useParams } from "react-router";
import { GAMES } from "../games/registry";
import { GROUPS } from "../games/types";
import { GroupIcon } from "../art/game-icons";
import { GameCard } from "./GameCard";
import { SoundToggle } from "./SoundToggle";
import { UiIcon } from "../art/soft3d/UiIcon";

/** One group: all its games as cards. */
export function GroupPage() {
  const { groupId } = useParams();
  const group = GROUPS.find((g) => g.id === groupId);
  if (!group) return <Navigate to="/" replace />;
  const games = GAMES.filter((g) => g.group === group.id);
  return (
    <div className="page">
      <header className="page-bar">
        <Link to="/" className="icon-btn" aria-label="Home">
          <UiIcon name="home" />
        </Link>
        <h1 className="page-title">
          <span className="title-icon">
            <GroupIcon id={group.id} />
          </span>
          {group.title}
        </h1>
        <div className="bar-actions">
          <SoundToggle />
        </div>
      </header>
      <div className="card-grid">
        {games.map((g, i) => (
          <GameCard key={g.id} game={g} index={i} />
        ))}
      </div>
    </div>
  );
}
