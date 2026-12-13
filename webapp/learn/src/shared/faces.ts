/**
 * Faces a child can pick as their profile picture.
 * Animals and bugs only. No human faces (the user's rule, 13 Dec 2026).
 * Emojis only (Emoji 13 or older), so they show on old phones too.
 */
export const FACES: { id: string; emoji: string; label: string }[] = [
  // Animals
  { id: "lion", emoji: "🦁", label: "lion" },
  { id: "tiger", emoji: "🐯", label: "tiger" },
  { id: "panda", emoji: "🐼", label: "panda" },
  { id: "bear", emoji: "🐻", label: "bear" },
  { id: "koala", emoji: "🐨", label: "koala" },
  { id: "dog", emoji: "🐶", label: "dog" },
  { id: "cat", emoji: "🐱", label: "cat" },
  { id: "rabbit", emoji: "🐰", label: "rabbit" },
  { id: "fox", emoji: "🦊", label: "fox" },
  { id: "monkey", emoji: "🐵", label: "monkey" },
  { id: "frog", emoji: "🐸", label: "frog" },
  { id: "unicorn", emoji: "🦄", label: "unicorn" },
  { id: "chick", emoji: "🐥", label: "chick" },
  { id: "owl", emoji: "🦉", label: "owl" },
  { id: "penguin", emoji: "🐧", label: "penguin" },
  // Bugs
  { id: "bee", emoji: "🐝", label: "bee" },
  { id: "ladybug", emoji: "🐞", label: "ladybug" },
  { id: "butterfly", emoji: "🦋", label: "butterfly" },
  { id: "spider", emoji: "🕷️", label: "spider" },
  { id: "snail", emoji: "🐌", label: "snail" },
  { id: "ant", emoji: "🐜", label: "ant" },
  { id: "bug", emoji: "🐛", label: "bug" },
];

/** Used when a saved child has no face yet, or an old face that is gone now. */
export const DEFAULT_FACE = "lion";

export const faceOf = (id: string | null | undefined) => FACES.find((f) => f.id === id) ?? FACES.find((f) => f.id === DEFAULT_FACE)!;
