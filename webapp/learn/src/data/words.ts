// Word helpers shared by the Letters games. Pure: no pictures are loaded here.
import type { Rng } from "../shared/random";

export type Word = { word: string; itemId: string };

export const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

/** Keep one entry per word. Only plain a-z words. */
export function cleanWords(list: Word[]): Word[] {
  const seen = new Set<string>();
  const out: Word[] = [];
  for (const w of list) {
    const word = w.word.toLowerCase();
    if (!/^[a-z]+$/.test(word) || seen.has(word)) continue;
    seen.add(word);
    out.push({ word, itemId: w.itemId });
  }
  return out;
}

/** The longest word we like for a difficulty. Level 1-3: 3-4 letters. 4-6: up to 5. 7+: any. */
export function maxLenFor(difficulty: number): number {
  if (difficulty <= 2) return 3;
  if (difficulty <= 3) return 4;
  if (difficulty <= 6) return 5;
  return 99;
}

/**
 * Pick n words that suit the level. Short words first at low levels.
 * If there are too few, we add the next closest words. Repeats only if the list is tiny.
 */
export function pickWords(rng: Rng, all: Word[], difficulty: number, n: number, opts: { minLen?: number; maxLen?: number } = {}): Word[] {
  const words = cleanWords(all);
  if (words.length === 0) return [];
  const minLen = opts.minLen ?? 2;
  const hardMax = opts.maxLen ?? 99;
  const maxLen = Math.min(hardMax, maxLenFor(difficulty));
  // Harder levels like longer words. Level 7-8: 5+ letters. Level 9-10: 6+ letters.
  const likeMin = Math.max(minLen, difficulty >= 9 ? 6 : difficulty >= 7 ? 5 : minLen);
  const inBand = (w: Word, lo: number) => w.word.length >= lo && w.word.length <= maxLen;

  let chosen = rng.sample(words.filter((w) => inBand(w, likeMin)), n);
  if (chosen.length < n) chosen = chosen.concat(rng.sample(words.filter((w) => !chosen.includes(w) && inBand(w, minLen)), n - chosen.length));
  if (chosen.length < n) {
    // Too few words in the band. Add the closest lengths.
    const target = Math.min(maxLen, 6);
    const rest = rng
      .shuffle(words.filter((w) => !chosen.includes(w) && w.word.length >= minLen && w.word.length <= hardMax))
      .sort((a, b) => Math.abs(a.word.length - target) - Math.abs(b.word.length - target));
    chosen = chosen.concat(rest.slice(0, n - chosen.length));
  }
  chosen = rng.shuffle(chosen);
  // Still short? Repeat words so the game can run.
  const base = chosen.length ? chosen : words;
  while (chosen.length < n) chosen.push(base[chosen.length % base.length]);
  return chosen;
}

/** Letters that look or sound alike. Used to make harder wrong choices. */
export const LOOKALIKE: Record<string, string[]> = {
  b: ["d", "p"], d: ["b", "p"], p: ["b", "q"], q: ["p", "g"], m: ["n", "w"], n: ["m", "h"],
  c: ["k", "s"], k: ["c", "g"], s: ["c", "z"], f: ["v", "t"], v: ["f", "w"], g: ["j", "q"],
  e: ["a", "i"], a: ["e", "o"], i: ["e", "l"], o: ["a", "u"], u: ["o", "n"], t: ["f", "l"],
};

/** n wrong letters, all different from `answer` and each other. Harder levels add look-alikes. */
export function wrongLetters(rng: Rng, answer: string, n: number, difficulty: number, avoid: string[] = []): string[] {
  const out = new Set<string>();
  if (difficulty >= 6) {
    for (const l of rng.shuffle(LOOKALIKE[answer] ?? [])) if (out.size < Math.min(1, n) && l !== answer && !avoid.includes(l)) out.add(l);
  }
  const pool = rng.shuffle(ALPHABET.filter((l) => l !== answer && !avoid.includes(l)));
  for (const l of pool) {
    if (out.size >= n) break;
    out.add(l);
  }
  return [...out];
}
