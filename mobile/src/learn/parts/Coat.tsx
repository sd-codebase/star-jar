import { useId } from "react";
import Svg, { Circle, ClipPath, G, Defs, Ellipse, Path, Pattern, Rect } from "react-native-svg";
import type { Coat } from "@learn/data/pairs";

/** A patch of an animal's coat, drawn as a pattern. */
export function CoatSwatch({ coat, size = 96 }: { coat: Coat; size?: number }) {
  const id = useId().replace(/:/g, "");
  const fg = coat.fg ?? "#000";
  let fill = coat.bg;
  let pattern = null;
  // Stripes are drawn as bars: react-native-svg on iOS breaks up a rotated pattern.
  const w = coat.animal === "bee" ? 14 : 18;
  const bar = w * (coat.animal === "zebra" ? 1 : 0.6);
  if (coat.kind === "stripes") {
    fill = coat.bg;
  } else if (coat.kind === "spots") {
    const ring = coat.animal === "leopard";
    pattern = (
      <Pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
        <Rect width="30" height="30" fill={coat.bg} />
        {ring ? (
          <>
            <Circle cx="8" cy="8" r="5" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="6 3" />
            <Circle cx="23" cy="23" r="5" fill="none" stroke={fg} strokeWidth="3" strokeDasharray="6 3" />
          </>
        ) : (
          <>
            <Circle cx="8" cy="8" r="6" fill={fg} />
            <Circle cx="23" cy="23" r="6" fill={fg} />
          </>
        )}
      </Pattern>
    );
    fill = `url(#${id})`;
  } else if (coat.kind === "patches") {
    pattern = (
      <Pattern id={id} width="34" height="30" patternUnits="userSpaceOnUse">
        <Rect width="34" height="30" fill={coat.bg} />
        <Path d="M3 3 L27 2 L30 14 L24 26 L5 27 L2 15 Z" fill={fg} />
      </Pattern>
    );
    fill = `url(#${id})`;
  }
  return (
    <Svg viewBox="0 0 100 70" width={size} height={size * 0.7}>
      {pattern && <Defs>{pattern}</Defs>}
      <Rect x="2" y="2" width="96" height="66" rx="14" fill={fill} stroke="#d6cfc2" strokeWidth="3" />
      {coat.kind === "stripes" && (
        <>
          <Defs>
            <ClipPath id={`${id}-clip`}>
              <Rect x="3.5" y="3.5" width="93" height="63" rx="12.5" />
            </ClipPath>
          </Defs>
          <G clipPath={`url(#${id}-clip)`}>
            <G transform="rotate(20)">
              {Array.from({ length: Math.ceil(160 / (w * 2)) }, (_, i) => (
                <Rect key={i} x={i * w * 2} y={-50} width={bar} height={150} fill={fg} />
              ))}
            </G>
          </G>
        </>
      )}
      {coat.kind === "blotches" &&
        (coat.animal === "panda" ? (
          <>
            <Ellipse cx="22" cy="20" rx="16" ry="12" fill={fg} />
            <Ellipse cx="78" cy="20" rx="16" ry="12" fill={fg} />
            <Rect x="6" y="44" width="88" height="20" rx="8" fill={fg} />
          </>
        ) : (
          <>
            <Path d="M14 10 Q32 4 36 18 Q40 32 22 30 Q8 28 14 10 Z" fill={fg} />
            <Path d="M60 30 Q80 22 86 38 Q90 56 70 56 Q52 54 60 30 Z" fill={fg} />
            <Circle cx="40" cy="54" r="7" fill={fg} />
          </>
        ))}
    </Svg>
  );
}
