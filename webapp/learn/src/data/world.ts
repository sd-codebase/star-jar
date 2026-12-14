import type { BinSet } from "../shared/sort-rounds";

/**
 * Lists for the science and "what do we need?" games.
 * From Science, Science Activity Plans, Weather, Placemats, Posters, Mother's Day and Teacher's Planner (Dec 2026).
 */

// Science Sort. Science (living things), Science Activity Plans (melt in the sun, soak up water).
export const SCIENCE_SORT: BinSet[] = [
  {
    bins: [
      { id: "alive", label: "Alive", pic: "heart", items: ["dog", "cat", "tree", "flower", "fish", "bird", "frog", "bee", "seedling", "baby", "horse", "butterfly"] },
      { id: "not", label: "Not alive", pic: "rock", items: ["car", "ball", "chair", "spoon", "book", "mug", "key", "shoe", "pencil", "bucket", "bicycle"] },
    ],
  },
  {
    from: 4,
    bins: [
      { id: "melts", label: "Melts", pic: "hot", items: ["ice", "ice-cream", "snowman", "chocolate", "candle", "butter"] },
      { id: "stays", label: "Stays the same", pic: "sun", items: ["rock", "key", "coin", "shell", "book", "spoon"] },
    ],
  },
  {
    from: 6,
    bins: [
      { id: "soaks", label: "Soaks it up", pic: "water", items: ["sponge", "tissue", "newspaper", "bread", "yarn"] },
      { id: "dry", label: "Stays dry", pic: "rain-umbrella", items: ["rock", "key", "spoon", "dish", "umbrella", "bottle"] },
    ],
  },
];

/**
 * Sink or Float. Science p9-p10, Science Activity Plans p7.
 * `surprise` things fool children: an apple and an orange float, an egg sinks.
 */
export type FloatThing = { id: string; floats: boolean; surprise?: boolean };
export const SINK_FLOAT: FloatThing[] = [
  { id: "duck", floats: true },
  { id: "leaf", floats: true },
  { id: "boat", floats: true },
  { id: "feather", floats: true },
  { id: "log", floats: true },
  { id: "ball", floats: true },
  { id: "canoe", floats: true },
  { id: "sponge", floats: true },
  { id: "apple", floats: true, surprise: true },
  { id: "orange", floats: true, surprise: true },
  { id: "rock", floats: false },
  { id: "key", floats: false },
  { id: "coin", floats: false },
  { id: "spoon", floats: false },
  { id: "anchor", floats: false },
  { id: "bolt", floats: false },
  { id: "ring", floats: false },
  { id: "scissors", floats: false },
  { id: "shell", floats: false, surprise: true },
  { id: "egg", floats: false, surprise: true },
];

/** A scene and the things that belong in it. A thing can belong to more than one scene. */
export type PickScene = { id: string; label: string; pic: string; good: string[] };

// Pack the Bag. Mother's Day p17, Teacher's Planner p63 (school bag).
export const TRIPS: PickScene[] = [
  { id: "school", label: "School", pic: "school", good: ["pencil", "books", "ruler", "crayon", "notebook", "scissors", "abacus"] },
  { id: "beach", label: "Beach", pic: "summer", good: ["swimsuit", "sunglasses", "flip-flops", "beach-umbrella", "bucket", "ball", "cap"] },
  { id: "snow", label: "Snow", pic: "snowman", good: ["scarf", "gloves", "coat", "boot", "sled", "ski"] },
  { id: "picnic", label: "Picnic", pic: "basket", good: ["sandwich", "apple", "juice", "cookie", "banana", "cake"] },
  { id: "bedtime", label: "Bedtime", pic: "bed", good: ["teddy", "brush", "book", "soap"] },
];

// Weather Watch. Weather, Placemats p32, Posters p16, Science p27-p29.
export const WEATHER: PickScene[] = [
  { id: "sunny", label: "Sunny", pic: "sun", good: ["sunglasses", "cap", "shorts", "swimsuit", "flip-flops", "beach-umbrella", "ice-cream"] },
  { id: "rainy", label: "Rainy", pic: "rain", good: ["umbrella", "boot", "coat", "rain-umbrella"] },
  { id: "snowy", label: "Snowy", pic: "snow", good: ["scarf", "gloves", "coat", "boot", "sled", "snowman"] },
  { id: "windy", label: "Windy", pic: "wind", good: ["kite", "coat", "scarf"] },
];

/** Mix the Colours. Science Activity Plans p3 (colour mixing spinner). */
export type Paint = { id: string; label: string; hex: string };
export const PAINTS: Record<string, Paint> = {
  red: { id: "red", label: "red", hex: "#ef4444" },
  yellow: { id: "yellow", label: "yellow", hex: "#facc15" },
  blue: { id: "blue", label: "blue", hex: "#3b82f6" },
  white: { id: "white", label: "white", hex: "#ffffff" },
  black: { id: "black", label: "black", hex: "#27272a" },
  orange: { id: "orange", label: "orange", hex: "#f97316" },
  green: { id: "green", label: "green", hex: "#22c55e" },
  purple: { id: "purple", label: "purple", hex: "#a855f7" },
  pink: { id: "pink", label: "pink", hex: "#f9a8d4" },
  grey: { id: "grey", label: "grey", hex: "#9ca3af" },
  "light-blue": { id: "light-blue", label: "light blue", hex: "#93c5fd" },
};
/** Two paints and what they make. `from` is the first level it shows. */
export const MIXES: { a: string; b: string; makes: string; from: number }[] = [
  { a: "red", b: "yellow", makes: "orange", from: 1 },
  { a: "yellow", b: "blue", makes: "green", from: 1 },
  { a: "blue", b: "red", makes: "purple", from: 1 },
  { a: "red", b: "white", makes: "pink", from: 4 },
  { a: "black", b: "white", makes: "grey", from: 4 },
  { a: "blue", b: "white", makes: "light-blue", from: 6 },
];
