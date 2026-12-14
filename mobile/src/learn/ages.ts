/**
 * Which activities each age sees. L = little (2 to 3), J = junior (4 to 5), B = big (6 and up).
 * An activity may suit two ages. One that is not listed is shown to everyone.
 */
import { useStore } from "@/lib/store";
import { ACTIVITIES, type Activity } from "./registry";
import { useChild } from "./store";

export type Band = "L" | "J" | "B";
export const BAND_LABEL: Record<Band, string> = { L: "Ages 2–3", J: "Ages 4–5", B: "Ages 6+" };

const BANDS: Record<string, string> = {
  // Colours & Shapes
  "colour-match": "LJ", "colour-by-number": "JB", "shadow-match": "LJ", "shape-match": "LJ", "mix-colours": "JB",
  "whose-coat": "LJ", "colour-hunt": "LJ", "shape-hunt": "LJ", "how-many-sides": "JB", "shape-builder": "LJ",
  // ABC
  "abc-cards": "LJ", "abc-gaps": "JB", "abc-path": "J", "first-sound": "JB", "starts-with": "JB", "missing-letter": "JB",
  "trace-letter": "LJ", "big-small": "J", "letter-puzzle": "J", "pick-small": "J", "letter-hunt": "LJ", "letter-styles": "B",
  "colour-letter": "LJ", "abc-dots": "J", "colour-by-letter": "JB", "vowel-hunt": "B", "vowel-gap": "B", "blend-start": "B",
  "letter-number": "J", "abc-order": "B",
  // Maths & Measuring
  "make-ten": "B", "picture-graph": "B", "add-take": "JB", "take-tap": "JB", "size-order": "LJ", "clock-match": "B",
  "size-words": "JB", "set-clock": "B", "days-months": "B", "heavy-light": "LJ", "how-long": "B",
  // Numbers
  "missing-numbers": "JB", "number-path": "J", "neighbours": "JB", "number-hunt": "LJ", "domino-dots": "J",
  "trace-number": "LJ", "count-tap": "LJ", "ten-frames": "JB", "count-each": "J", "number-cards": "J",
  "number-names": "B", "rocket-countdown": "JB", "more-less": "JB", "crocodile": "B", "enough": "LJ",
  // Play Together
  "board-race": "LJ", "snakes-ladders": "JB", "full-house": "B", "dress-up": "LJ",
  // Puzzles
  "find-the-way": "LJ", "join-dots": "J", "spot-changes": "JB", "trace-path": "LJ", "pattern-train": "JB", "sort-it": "LJ",
  "pack-bag": "JB", "go-together": "LJ", "odd-one": "LJ", "other-half": "LJ", "find-twins": "LJ", "i-spy": "LJ",
  "where-is": "LJ", "left-right": "JB", "what-did-you-see": "JB", "picture-puzzle": "LJ", "tangled-lines": "JB", "picture-sudoku": "B",
  // Words & Stories
  "who-says": "LJ", "sight-words": "JB", "word-pairs": "B", "mixed-up-words": "B", "word-search": "B", "theme-search": "B",
  "picture-crossword": "B", "word-bingo": "B", "opposites": "JB", "rhyme-time": "JB", "word-families": "B", "my-family": "LJ",
  "story-order": "JB", "who-said": "JB",
  // My World
  "animal-homes": "LJ", "fruit-veg": "LJ", "land-sea-air": "LJ", "four-seasons": "JB", "day-night": "LJ", "tidy-up": "LJ",
  "weather-watch": "LJ", "sink-float": "JB", "science-sort": "B", "job-match": "JB", "feelings": "LJ", "first-next-last": "JB",
  "planet-line": "B", "good-choice": "JB", "body-parts": "JB", "five-senses": "JB",
};

export function bandOf(birthdate: string, today = new Date()): Band {
  const [y, m, d] = birthdate.split("-").map(Number);
  const age = today.getFullYear() - y - (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d) ? 1 : 0);
  return age < 4 ? "L" : age < 6 ? "J" : "B";
}

/** The age group of whoever is playing; null when their birthday is not known (they see everything). */
export function useBand(): Band | null {
  const id = useChild().id;
  return useStore((s) => {
    const kid = s.data?.kids.find((k) => `sj-${k.id}` === id);
    return kid?.birthdate ? bandOf(kid.birthdate) : null;
  });
}

export function useActivities(): Activity[] {
  const band = useBand();
  return band ? ACTIVITIES.filter((a) => (BANDS[a.id] ?? "LJB").includes(band)) : ACTIVITIES;
}
