import { useId } from "react";
import type { Coat } from "../../data/pairs";

/** A patch of an animal's coat, drawn as a pattern. */
export function CoatSwatch({ coat }: { coat: Coat }) {
  const id = useId().replace(/:/g, "");
  const fg = coat.fg ?? "#000";
  let fill = coat.bg;
  let pattern = null;
  if (coat.kind === "stripes") {
    const w = coat.animal === "bee" ? 14 : 18;
    pattern = (
      <pattern id={id} width={w * 2} height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
        <rect width={w * 2} height="40" fill={coat.bg} />
        <rect width={w * (coat.animal === "zebra" ? 1 : 0.6)} height="40" fill={fg} />
      </pattern>
    );
    fill = `url(#${id})`;
  } else if (coat.kind === "spots") {
    const ring = coat.animal === "leopard";
    pattern = (
      <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
        <rect width="30" height="30" fill={coat.bg} />
        {ring ? (
          <>
            <circle cx="8" cy="8" r="5" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="6 3" />
            <circle cx="23" cy="23" r="5" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="6 3" />
          </>
        ) : (
          <>
            <circle cx="8" cy="8" r="6" fill={fg} />
            <circle cx="23" cy="23" r="6" fill={fg} />
          </>
        )}
      </pattern>
    );
    fill = `url(#${id})`;
  } else if (coat.kind === "patches") {
    pattern = (
      <pattern id={id} width="34" height="30" patternUnits="userSpaceOnUse">
        <rect width="34" height="30" fill={coat.bg} />
        <path d="M3 3 L27 2 L30 14 L24 26 L5 27 L2 15 Z" fill={fg} />
      </pattern>
    );
    fill = `url(#${id})`;
  }
  return (
    <svg viewBox="0 0 100 70" className="coat" aria-hidden="true">
      {pattern && <defs>{pattern}</defs>}
      <rect x="2" y="2" width="96" height="66" rx="14" fill={fill} stroke="#d6cfc2" strokeWidth="3" />
      {coat.kind === "blotches" &&
        (coat.animal === "panda" ? (
          <>
            <ellipse cx="22" cy="20" rx="16" ry="12" fill={fg} />
            <ellipse cx="78" cy="20" rx="16" ry="12" fill={fg} />
            <rect x="6" y="44" width="88" height="20" rx="8" fill={fg} />
          </>
        ) : (
          <>
            <path d="M14 10 Q32 4 36 18 Q40 32 22 30 Q8 28 14 10 Z" fill={fg} />
            <path d="M60 30 Q80 22 86 38 Q90 56 70 56 Q52 54 60 30 Z" fill={fg} />
            <circle cx="40" cy="54" r="7" fill={fg} />
          </>
        ))}
    </svg>
  );
}
