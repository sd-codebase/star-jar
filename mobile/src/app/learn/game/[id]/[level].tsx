import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import Animated, { FadeInDown } from "react-native-reanimated";
import Celebration from "@/learn/Celebration";
import { activity, PLAYS } from "@/learn/registry";
import { sounds } from "@/learn/sounds";
import { useProgress } from "@/learn/store";
import { Screen } from "@/learn/ui";
import { MAX_LEVEL } from "@learn/shared/progress-merge";
import { levelSeed, makeRng, newSeed } from "@learn/shared/random";
import { starsFor } from "@learn/shared/stars";

/** One activity. `level` is 1 to 10, or "surprise". */
export default function Play() {
  const { id, level: param } = useLocalSearchParams<{ id: string; level: string }>();
  // A new key for each level, so "Next" starts a fresh screen.
  return <PlayLevel key={`${id}/${param}`} id={id} level={param === "surprise" ? null : Number(param)} />;
}

function PlayLevel({ id, level }: { id: string; level: number | null }) {
  const router = useRouter();
  const { record } = useProgress();
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);
  const a = activity(id);
  const Game = PLAYS[id];
  const { seed, difficulty } = useMemo(() => {
    if (level !== null) return { seed: levelSeed(id, level), difficulty: level };
    // `round` asks for a new surprise puzzle.
    const s = newSeed() + round;
    return { seed: s, difficulty: makeRng(s).int(2, 8) };
  }, [id, level, round]);
  if (!a || !Game) return null;

  return (
    <>
      <Screen title={a.title} subtitle={level === null ? "Surprise!" : `Level ${level}`} instruction={a.instruction} paper="sheet" onBack={() => router.back()}>
        <Animated.View key={`${seed}-${round}`} entering={FadeInDown} style={{ flex: 1, paddingTop: 8, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <Game
            seed={seed}
            difficulty={difficulty}
            onDone={({ mistakes }) => {
              const got = starsFor(mistakes);
              sounds.win();
              record({ gameId: id, level, stars: got });
              setStars(got);
            }}
          />
        </Animated.View>
      </Screen>
      {stars > 0 && (
        <Celebration
          stars={stars}
          level={level}
          onHome={() => router.dismissTo("/learn")}
          onAgain={() => {
            setStars(0);
            setRound(round + 1);
          }}
          onNext={level !== null && level < MAX_LEVEL ? () => router.replace(`/learn/game/${id}/${level + 1}`) : undefined}
        />
      )}
    </>
  );
}
