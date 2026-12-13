import { Link } from "react-router";
import { motion } from "motion/react";
import type { GameDef } from "../games/types";
import { GROUPS } from "../games/types";
import { useProgress } from "../shared/ProgressContext";
import { GameIcon } from "../art/game-icons";
import { FavButton } from "./FavButton";

/** One game as a card: its icon, its name, its stars, and a heart. */
export function GameCard({ game, index }: { game: GameDef; index: number }) {
  const { progress } = useProgress();
  const color = GROUPS.find((g) => g.id === game.group)?.color;
  const done = Object.keys(progress.games[game.id]?.levels ?? {}).length;
  return (
    <motion.div className="card-wrap" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
      <Link to={`/game/${game.id}`} className="game-card" style={{ borderColor: color }}>
        <GameIcon id={game.id} fallback={game.icon} />
        <span className="card-title">{game.title}</span>
        {done > 0 && <span className="card-done">★ {done}/10</span>}
      </Link>
      <FavButton gameId={game.id} title={game.title} />
    </motion.div>
  );
}
