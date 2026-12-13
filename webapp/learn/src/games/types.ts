import type { ComponentType } from "react";

export type GroupId = "letters" | "words" | "numbers" | "maths" | "colours" | "world" | "puzzles" | "play";

/** The 8 groups. The home page shows one tile for each. */
export const GROUPS: { id: GroupId; title: string; color: string; blurb: string }[] = [
  { id: "letters", title: "ABC", color: "#fb923c", blurb: "Letters and sounds" },
  { id: "words", title: "Words & Stories", color: "#14b8a6", blurb: "Read, rhyme and tell" },
  { id: "numbers", title: "Numbers", color: "#22c55e", blurb: "Count and find numbers" },
  { id: "maths", title: "Maths & Measuring", color: "#0ea5e9", blurb: "Add, take, time and size" },
  { id: "colours", title: "Colours & Shapes", color: "#ec4899", blurb: "Paint, match and build" },
  { id: "world", title: "My World", color: "#f59e0b", blurb: "Animals, weather and me" },
  { id: "puzzles", title: "Puzzles", color: "#6366f1", blurb: "Think, look and remember" },
  { id: "play", title: "Play Together", color: "#a855f7", blurb: "Games with family" },
];

export type PlayProps = {
  /** Same seed = same puzzle. Use makeRng(seed) for every random choice. */
  seed: number;
  /** 1 (easy) to 10 (hard). Fixed levels use their number. "Surprise me" picks one. */
  difficulty: number;
  /** Call once when the child finishes. mistakes = wrong taps or drops. */
  onDone: (result: { mistakes: number }) => void;
};

export type GameDef = {
  /** Short kebab-case id. Used in the URL and saved stars. Never change it after launch. */
  id: string;
  title: string;
  /** What the voice says when the game starts. Short. Plain words. */
  instruction: string;
  group: GroupId;
  /** Sort order inside the group. */
  order: number;
  /** A picture id for the game card. From src/data/pics.ts or src/art/items. */
  icon: string;
  Play: ComponentType<PlayProps>;
};
