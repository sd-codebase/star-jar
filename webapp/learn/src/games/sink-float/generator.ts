import { makeRng } from "../../shared/random";
import { SINK_FLOAT, type FloatThing } from "../../data/world";

/**
 * Sink or Float. Level 1-3: 4 easy things. Level 4-7: 6 things.
 * Level 8-10: 6 things, at least 2 that fool you (an apple floats, an egg sinks).
 * Always some that float and some that sink.
 */
export function generate(seed: number, level: number): { things: FloatThing[] } {
  const rng = makeRng(seed);
  const n = level <= 3 ? 4 : 6;
  const easy = SINK_FLOAT.filter((t) => !t.surprise);
  const tricky = SINK_FLOAT.filter((t) => t.surprise);
  const pool = level <= 3 ? easy : level <= 7 ? SINK_FLOAT : easy;
  const fixed = level >= 8 ? rng.sample(tricky, 2) : [];
  const rest = n - fixed.length;
  const floats = rng.sample(pool.filter((t) => t.floats && !fixed.includes(t)), Math.ceil(rest / 2));
  const sinks = rng.sample(pool.filter((t) => !t.floats && !fixed.includes(t)), rest - floats.length);
  return { things: rng.shuffle([...fixed, ...floats, ...sinks]) };
}
