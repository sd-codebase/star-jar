import { Pic } from "../../art/Pic";

/** The left or right half of a picture. Two halves side by side make the whole picture. */
export function Half({ id, side, size = 80 }: { id: string; side: "left" | "right"; size?: number }) {
  const s = `calc(${size}px * var(--fit))`;
  return (
    <span className={`oh-half ${side}`} style={{ width: `calc(${size / 2}px * var(--fit))`, height: s }}>
      <span className="oh-inner" style={{ width: s, height: s, marginLeft: side === "right" ? `calc(${-size / 2}px * var(--fit))` : 0 }}>
        <Pic id={id} size="100%" decorative />
      </span>
    </span>
  );
}
