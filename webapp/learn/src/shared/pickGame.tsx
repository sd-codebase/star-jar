import { useMemo, type ReactNode } from "react";
import type { PlayProps } from "../games/types";
import type { PickScene } from "../data/world";
import { makeRng } from "./random";
import { useRounds } from "./rounds";
import { TapAllBoard } from "./TapAllBoard";
import { RoundDots } from "./ui";
import { notify } from "./notify";
import { Pic, picLabel } from "../art/Pic";
import "./pick-game.css";

export type PickRound = { scene: PickScene; things: { id: string; good: boolean }[] };

/**
 * Rounds for a "tap what belongs" game. Each round shows one scene,
 * some things that belong and the same number that do not.
 * Level 1-3: 2 + 2. Level 4-7: 3 + 3. Level 8-10: 4 + 4.
 */
export function makePickRounds(scenes: PickScene[], seed: number, level: number, rounds = 3, counts?: (level: number) => [good: number, bad: number]): PickRound[] {
  const rng = makeRng(seed);
  const k = level <= 3 ? 2 : level <= 7 ? 3 : 4;
  const [nGood, nBad] = counts ? counts(level) : [k, k];
  const order = rng.shuffle(scenes);
  return Array.from({ length: rounds }, (_, r) => {
    const scene = order[r % order.length];
    const all = [...new Set(scenes.flatMap((s) => s.good))];
    const bad = all.filter((id) => !scene.good.includes(id));
    const good = rng.sample(scene.good, Math.min(nGood, scene.good.length));
    const wrong = rng.sample(bad, Math.min(nBad, bad.length));
    return { scene, things: rng.shuffle([...good.map((id) => ({ id, good: true })), ...wrong.map((id) => ({ id, good: false }))]) };
  });
}

/** Build the Play screen for a "tap what belongs" game. */
export type PickConfig = {
  /** The scenes, or the scenes for a level. */
  scenes: PickScene[] | ((level: number) => PickScene[]);
  ask: (s: PickScene) => string;
  wrong: (thing: string, s: PickScene) => string;
  done: string;
  /** How many right and wrong things at a level. Default 2+2, 3+3, 4+4. */
  counts?: (level: number) => [good: number, bad: number];
  /** Draw the scene picture. Default: its emoji. */
  head?: (s: PickScene) => ReactNode;
  /** Columns for n things. */
  cols?: (n: number) => number;
};
export const scenesFor = (cfg: PickConfig, level: number) => (typeof cfg.scenes === "function" ? cfg.scenes(level) : cfg.scenes);

export function makePickPlay(cfg: PickConfig) {
  return function Play({ seed, difficulty, onDone }: PlayProps) {
    const rounds = useMemo(() => makePickRounds(scenesFor(cfg, difficulty), seed, difficulty, 3, cfg.counts), [seed, difficulty]);
    const { round, total, miss, next } = useRounds(rounds.length, onDone);
    const r = rounds[round];
    const n = r.things.length;
    return (
      <>
        <RoundDots total={total} done={round} />
        <div className="pk-scene" key={`h${round}`}>
          {cfg.head ? cfg.head(r.scene) : <Pic id={r.scene.pic} size={84} decorative />}
          <span className="pk-ask">{cfg.ask(r.scene)}</span>
        </div>
        <TapAllBoard
          key={round}
          cols={cfg.cols ? cfg.cols(n) : n <= 4 ? n : Math.ceil(n / 2)}
          things={r.things.map((t) => ({ id: t.id, good: t.good, label: picLabel(t.id), view: <Pic id={t.id} size="100%" decorative /> }))}
          miss={miss}
          wrongText={(t) => cfg.wrong(t.label, r.scene)}
          onFinish={() => {
            notify(cfg.done, "success", 1300);
            void next(1300);
          }}
        />
      </>
    );
  };
}
