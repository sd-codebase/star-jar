import { Link } from "react-router";
import { motion } from "motion/react";
import { GAMES } from "../games/registry";
import { GROUPS } from "../games/types";
import { useChild, useChildren } from "../shared/ChildContext";
import { loadHomeView, saveHomeView } from "../shared/offline-store";
import { faceOf } from "../shared/faces";
import { Avatar } from "./FacePicker";
import { useProgress } from "../shared/ProgressContext";
import { totalStars } from "../shared/progress-merge";
import { GroupIcon } from "../art/game-icons";
import { SoundToggle } from "./SoundToggle";
import { UiIcon } from "../art/soft3d/UiIcon";
import { useState } from "react";
import { canLeaveForStarJar, fromStarJar, leaveForStarJar } from "../shared/star-jar";
import { GameCard } from "./GameCard";
import { useStories } from "../stories/library";
import { Pic } from "../art/Pic";

type View = "all" | "fav";

export function Home() {
  const child = useChild();
  const stories = useStories();
  const { children: kids, choose } = useChildren();
  const { progress, favorites } = useProgress();
  const [view, setViewState] = useState<View>(() => loadHomeView(child.id));
  const setView = (v: View) => {
    setViewState(v);
    saveHomeView(child.id, v);
  };
  const favGames = favorites.map((id) => GAMES.find((g) => g.id === id)).filter((g) => g !== undefined);
  const name = child.name;

  return (
    <div className="page home">
      <header className="home-top">
        {/* Where to go: back to Star Jar on the left, sound and grown-ups on the right. All one height. */}
        <div className="home-bar">
          {canLeaveForStarJar() && (
            <button type="button" className="grown-btn exit-btn" onClick={leaveForStarJar} aria-label="Back to Star Jar">
              ← 🫙 Star Jar
            </button>
          )}
          <div className="home-bar-end">
            <SoundToggle />
            <Link to="/grown-ups" className="grown-btn" aria-label="Grown-ups. Needs a sum.">
              <UiIcon name="lock" size="1.3em" /> Grown-ups
            </Link>
          </div>
        </div>

        {/* Who is playing, and their stars. */}
        <div className="player-card">
          {kids.length > 1 && !fromStarJar() ? (
            <button type="button" className="avatar-btn" onClick={() => choose(null)} aria-label={`${name}. Tap to change who is playing.`} title="Change who is playing">
              <Avatar emoji={faceOf(child.face).emoji} />
            </button>
          ) : (
            <Avatar emoji={faceOf(child.face).emoji} />
          )}
          <h1 className="hello">
            Hi {name}! <UiIcon name="wave" />
          </h1>
          <p className="star-count" aria-label={`${totalStars(progress)} stars`}>
            <span className="star on">★</span> {totalStars(progress)}
          </p>
        </div>

        <div className="view-switch" role="tablist" aria-label="Show activities">
          <button type="button" role="tab" aria-selected={view === "all"} className={view === "all" ? "on" : ""} onClick={() => setView("all")}>
            All
          </button>
          <button type="button" role="tab" aria-selected={view === "fav"} className={view === "fav" ? "on" : ""} onClick={() => setView("fav")}>
            <UiIcon name="heart" /> Favourites{favGames.length > 0 && <span className="view-count">{favGames.length}</span>}
          </button>
        </div>
      </header>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/stories" className="story-banner">
          <span className="story-banner-books" aria-hidden="true">
            {stories.slice(0, 3).map((s) => (
              <span key={s.id} style={{ ["--book" as string]: s.color }}>
                <Pic id={s.pic} size="70%" decorative />
              </span>
            ))}
          </span>
          <span className="story-banner-text">
            <span className="story-banner-title">📚 Story Library</span>
            <span className="story-banner-blurb">Read stories. Tap a word to hear it.</span>
          </span>
          <span className="story-banner-go" aria-hidden="true">▶</span>
        </Link>
      </motion.div>

      {view === "fav" ? (
        favGames.length ? (
          <div className="card-grid fav-grid">
            {favGames.map((g, i) => (
              <GameCard key={g.id} game={g} index={i} />
            ))}
          </div>
        ) : (
          <div className="fav-empty">
            <UiIcon name="heart-off" size="72px" />
            <p>No favourites yet.</p>
            <p className="fav-hint">
              Tap the <UiIcon name="heart" /> on an activity to keep it here.
            </p>
          </div>
        )
      ) : (
      <nav className="tile-grid" aria-label="Activity groups">
        {GROUPS.map((group, i) => {
          const games = GAMES.filter((g) => g.group === group.id);
          if (games.length === 0) return null;
          const stars = games.reduce((n, g) => n + Object.values(progress.games[g.id]?.levels ?? {}).reduce((a, b) => a + b, 0), 0);
          return (
            <motion.div key={group.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/group/${group.id}`} className="group-tile" style={{ ["--tile" as string]: group.color }}>
                <span className="tile-art">
                  <GroupIcon id={group.id} />
                </span>
                <span className="tile-title">{group.title}</span>
                <span className="tile-blurb">{group.blurb}</span>
                <span className="tile-meta">
                  {games.length} activities{stars > 0 && <span className="tile-stars"> · ★ {stars}</span>}
                </span>
              </Link>
            </motion.div>
          );
        })}
      </nav>
      )}
    </div>
  );
}
