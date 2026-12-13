import { Pic } from "../../art/Pic";
import type { Token } from "./generator";

const FILL: Record<string, string> = { red: "#ef4444", blue: "#3b82f6", yellow: "#facc15", green: "#22c55e", purple: "#a855f7", orange: "#f97316" };
const SHAPE_FILL: Record<string, string> = { circle: "#3b82f6", square: "#ef4444", triangle: "#22c55e", star: "#facc15", heart: "#ec4899", diamond: "#a855f7" };

const SHAPE_PATH: Record<string, string> = {
  square: "M18 18H82V82H18Z",
  triangle: "M50 14L88 84H12Z",
  star: "M50 8L61 38H93L67 57L77 89L50 70L23 89L33 57L7 38H39Z",
  heart: "M50 86C14 60 8 40 20 26C32 12 46 20 50 30C54 20 68 12 80 26C92 40 86 60 50 86Z",
  diamond: "M50 8L88 50L50 92L12 50Z",
};

/** The word a screen reader says for a token. */
export const tokenName = (t: Token) => {
  const [k, v] = t.split(":");
  return k === "c" ? `${v} ball` : v;
};

/** One thing on a train car. */
export function TokenView({ t }: { t: Token }) {
  const [k, v] = t.split(":");
  if (k === "p") return <Pic id={v} size="100%" decorative />;
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      {k === "c" ? (
        <>
          <circle cx="50" cy="50" r="38" fill={FILL[v]} stroke="#3a2e39" strokeWidth="4" />
          <circle cx="38" cy="36" r="9" fill="#fff" opacity="0.5" />
        </>
      ) : v === "circle" ? (
        <circle cx="50" cy="50" r="38" fill={SHAPE_FILL[v]} stroke="#3a2e39" strokeWidth="4" />
      ) : (
        <path d={SHAPE_PATH[v]} fill={SHAPE_FILL[v]} stroke="#3a2e39" strokeWidth="4" strokeLinejoin="round" />
      )}
    </svg>
  );
}
