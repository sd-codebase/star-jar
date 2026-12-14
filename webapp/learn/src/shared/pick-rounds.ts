/** Plain round-making rules, shared with the phone app. No web code here. */
import type { PickScene } from "../data/world";
import { makeRng } from "./random";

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
