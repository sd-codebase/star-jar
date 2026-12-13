import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { findGame } from "../games/registry";
import { levelSeed, newSeed, makeRng } from "../shared/random";
import { sounds } from "../shared/sounds";
import { starsFor } from "../shared/stars";
import { useProgress } from "../shared/ProgressContext";
import { MAX_LEVEL } from "../shared/progress-merge";
import { Celebration } from "./Celebration";
import { NotFound } from "./NotFound";
import { SoundToggle } from "./SoundToggle";
import { clearNote } from "../shared/notify";
import { useAutoFit } from "../shared/fit";
import { UiIcon } from "../art/soft3d/UiIcon";

/**
 * Plays one game. The URL picks the mode:
 *   /game/count-tap/3        fixed level 3
 *   /game/count-tap/surprise a new random puzzle each time
 */
/**
 * A new key for each game and level. So "Next" starts a fresh screen.
 * Without it React keeps the old screen, and the "well done" box stays open.
 */
export function GameScreen() {
  const { gameId, level } = useParams();
  return <GameScreenInner key={`${gameId}/${level}`} />;
}

function GameScreenInner() {
  const { gameId, level: levelParam } = useParams();
  const game = findGame(gameId);
  const navigate = useNavigate();
  const { record } = useProgress();

  const level = levelParam === "surprise" ? null : Number(levelParam);
  const validLevel = level === null || (Number.isInteger(level) && level >= 1 && level <= MAX_LEVEL);

  // A new "round key" makes a fresh puzzle. Surprise mode gets a new seed each time.
  const [playKey, setPlayKey] = useState(0);
  const [result, setResult] = useState<{ stars: 1 | 2 | 3 } | null>(null);

  const { seed, difficulty } = useMemo(() => {
    if (level !== null) return { seed: levelSeed(gameId ?? "", level), difficulty: level };
    const s = newSeed();
    return { seed: s, difficulty: makeRng(s).int(2, 8) };
    // playKey is a deliberate dependency: it asks for a new surprise puzzle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameId, level, playKey]);

  // A note from the last game should not stay on the new one.
  useEffect(() => clearNote, []);

  // Fit this game to the screen. A new puzzle (playKey) fits again.
  const screenRef = useRef<HTMLDivElement>(null);
  useAutoFit(screenRef, `${seed}-${playKey}`);

  const onDone = useCallback(
    ({ mistakes }: { mistakes: number }) => {
      if (!game) return;
      const stars = starsFor(mistakes);
      sounds.win();
      record({ gameId: game.id, level, stars });
      setResult({ stars });
    },
    [game, level, record],
  );

  if (!game || !validLevel) return <NotFound />;

  const again = () => {
    setResult(null);
    setPlayKey((k) => k + 1);
  };
  const next = level !== null && level < MAX_LEVEL ? () => navigate(`/game/${game.id}/${level + 1}`) : null;

  return (
    <div className="game-screen" ref={screenRef}>
      <header className="game-bar">
        <Link to={`/game/${game.id}`} className="icon-btn" aria-label="Back to levels">
          <UiIcon name="back" />
        </Link>
        <div className="game-bar-title">
          <h1>{game.title}</h1>
          <span className="level-tag">{level === null ? "Surprise!" : `Level ${level}`}</span>
        </div>
        <div className="bar-actions">
          <SoundToggle />
        </div>
      </header>

      <p className="game-instruction">{game.instruction}</p>

      <main className="game-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${seed}-${playKey}`}
            className="game-stage"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <game.Play seed={seed} difficulty={difficulty} onDone={onDone} />
          </motion.div>
        </AnimatePresence>
      </main>

      {result && (
        <Celebration
          stars={result.stars}
          onAgain={again}
          onNext={next ?? undefined}
          isSurprise={level === null}
          onHome={() => navigate("/")}
        />
      )}
    </div>
  );
}
