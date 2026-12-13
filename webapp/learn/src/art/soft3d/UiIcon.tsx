import type { CSSProperties, FC } from "react";
import { Box, Circle, INK, PAL, Part, Shine } from "./kit";
import { SOFT3D } from "./index";

/**
 * Small Smooth 3D icons for buttons and marks in the app (home, back, sound ...).
 * Some reuse a picture from the picture list. The rest are drawn here.
 * Each one is drawn in a 100 x 100 box, with no ground shadow.
 */
export type UiIconName =
  | "home"
  | "back"
  | "next"
  | "bell"
  | "bell-off"
  | "gift"
  | "lock"
  | "replay"
  | "wave"
  | "finish-flag"
  | "trophy"
  | "medal"
  | "party"
  | "warning"
  | "right"
  | "wrong"
  | "point"
  | "tap"
  | "thumb-up"
  | "thumb-down"
  | "heart"
  | "heart-off";

const ARROW = "M8 50 C8 47 9 45 11 43 L38 18 C42 14 48 17 48 22 L48 34 L84 34 C89 34 92 37 92 42 L92 58 C92 63 89 66 84 66 L48 66 L48 78 C48 83 42 86 38 82 L11 57 C9 55 8 53 8 50 Z";
const HEART = "M50 88 C44 82 10 60 10 34 C10 18 22 8 34 8 C42 8 47 12 50 18 C53 12 58 8 66 8 C78 8 90 18 90 34 C90 60 56 82 50 88 Z";
const BELL = "M50 18 C30 18 26 36 24 52 C22 64 16 68 12 74 Q50 82 88 74 C84 68 78 64 76 52 C74 36 70 18 50 18 Z";

/** Picture ids from the picture list that make good icons as they are. */
const FROM_PICS: Partial<Record<UiIconName, string>> = {
  home: "house",
  bell: "bell",
  gift: "gift",
  trophy: "prize",
  warning: "warning",
  tap: "finger",
  "thumb-up": "thumb",
};

const DRAWN: Partial<Record<UiIconName, FC>> = {
  back: () => <Part d={ARROW} c="blue" />,
  next: () => <Part d={ARROW} c="yellow" t="translate(100 0) scale(-1 1)" />,
  "bell-off": () => (
    <g>
      <Circle cx={50} cy={80} r={8} c="grey" />
      <Part d={BELL} c="grey" />
      <Box x={6} y={45} w={88} h={10} r={5} c="red" t="rotate(40 50 50)" />
    </g>
  ),
  lock: () => (
    <g>
      <Part d="M28 46 L28 34 C28 18 38 8 50 8 C62 8 72 18 72 34 L72 46 L61 46 L61 34 C61 25 56 19 50 19 C44 19 39 25 39 34 L39 46 Z" c="grey" />
      <Box x={18} y={42} w={64} h={48} r={12} c="yellow" />
      <circle cx="50" cy="61" r="6.5" fill={INK} />
      <path d="M50 62 L50 76" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
  replay: () => {
    // A thick round arrow, going almost all the way round.
    const p = (a: number, r: number) => {
      const t = (a * Math.PI) / 180;
      return `${(50 + r * Math.cos(t)).toFixed(1)} ${(52 + r * Math.sin(t)).toFixed(1)}`;
    };
    const d = `M${p(-60, 40)} A40 40 0 1 1 ${p(-150, 40)} L${p(-150, 48)} L${p(-120, 33)} L${p(-150, 18)} L${p(-150, 26)} A26 26 0 1 0 ${p(-60, 26)} Z`;
    return <Part d={d} c="blue" />;
  },
  wave: () => {
    const Hand = SOFT3D.hand;
    return (
      <g>
        <g transform="rotate(-18 50 70)">
          <Hand />
        </g>
        <g fill="none" stroke={PAL.orange[0]} strokeWidth="4" strokeLinecap="round">
          <path d="M84 20 C90 26 92 34 90 42 M8 30 C4 38 4 46 8 54" />
        </g>
      </g>
    );
  },
  "finish-flag": () => (
    <g>
      <Box x={14} y={8} w={8} h={84} r={4} c="grey" />
      <Part d="M22 12 C40 6 52 18 70 12 C78 10 84 10 90 12 L90 54 C84 52 78 52 70 54 C52 60 40 48 22 54 Z" c="white" />
      <g fill={PAL.black[0]}>
        <path d="M22 12 C28 10 33 10 38 11 L38 25 C33 24 28 24 22 26 Z" />
        <path d="M54 16 C60 17 65 16 70 14 L70 28 C65 30 60 31 54 30 Z" />
        <path d="M38 25 C44 26 49 28 54 30 L54 44 C49 42 44 40 38 39 Z" />
        <path d="M70 28 C76 26 82 26 90 26 L90 40 C82 40 76 40 70 42 Z" />
        <path d="M22 40 C28 38 33 38 38 39 L38 53 C33 52 28 52 22 54 Z" />
        <path d="M54 44 C60 45 65 44 70 42 L70 56 C65 58 60 59 54 58 Z" />
      </g>
    </g>
  ),
  medal: () => (
    <g>
      <Part d="M24 6 L42 6 L58 44 L42 50 Z" c="blue" />
      <Part d="M76 6 L58 6 L42 44 L58 50 Z" c="red" />
      <Circle cx={50} cy={64} r={25} c="yellow" />
      <Part d="M50 49 L54.5 59 L65 60 L57 67 L59.5 78 L50 72.5 L40.5 78 L43 67 L35 60 L45.5 59 Z" c="orange" />
      <Shine x={38} y={54} r={5} />
    </g>
  ),
  party: () => (
    <g>
      <Part d="M10 90 L30 36 L64 70 Z" c="purple" />
      <path d="M22 66 L38 80 M28 50 L50 70" stroke={PAL.yellow[0]} strokeWidth="5" strokeLinecap="round" />
      <g fill="none" strokeWidth="4" strokeLinecap="round">
        <path d="M46 40 C50 28 44 22 52 14" stroke={PAL.pink[2]} />
        <path d="M58 52 C66 46 72 52 82 46" stroke={PAL.teal[2]} />
      </g>
      <Circle cx={66} cy={22} r={5} c="red" />
      <Circle cx={84} cy={30} r={4.5} c="yellow" />
      <Circle cx={78} cy={64} r={4.5} c="green" />
      <Circle cx={38} cy={16} r={4} c="blue" />
      <Box x={70} y={8} w={8} h={8} r={2} c="orange" t="rotate(30 74 12)" />
      <Box x={86} y={48} w={7} h={7} r={2} c="pink" t="rotate(20 89 51)" />
    </g>
  ),
  right: () => (
    <g>
      <Circle cx={50} cy={50} r={42} c="green" />
      <path d="M30 52 L44 66 L72 36" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  wrong: () => (
    <g>
      <Circle cx={50} cy={50} r={42} c="red" />
      <path d="M34 34 L66 66 M66 34 L34 66" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
    </g>
  ),
  point: () => (
    <g>
      <Box x={6} y={36} w={16} h={34} r={5} c="blue" />
      <Box x={18} y={34} w={42} h={40} r={13} c="skin" />
      <Box x={40} y={34} w={50} h={14} r={7} c="skin" />
      <rect x="78" y="37" width="9" height="8" rx="4" fill="#fde9d8" />
      <g fill="none" stroke={PAL.skin[2]} strokeWidth="2.4" strokeLinecap="round">
        <path d="M30 56 L52 56 M30 65 L50 65" />
      </g>
      <Box x={22} y={24} w={30} h={13} r={6.5} c="skin" t="rotate(18 37 30)" />
    </g>
  ),
  heart: () => (
    <g>
      <Part d={HEART} c="red" />
      <ellipse cx="28" cy="28" rx="8" ry="5" fill="#fff" opacity="0.55" transform="rotate(-35 28 28)" />
    </g>
  ),
  "heart-off": () => <Part d={HEART} c="grey" />,
  "thumb-down": () => {
    const Thumb = SOFT3D.thumb;
    return (
      <g transform="rotate(180 50 50)">
        <Thumb />
      </g>
    );
  },
};

/** The drawing alone, as SVG children in a 100 x 100 box. Use it inside another SVG. */
export function UiDrawing({ name }: { name: UiIconName }) {
  const picId = FROM_PICS[name];
  const Drawing = (picId && SOFT3D[picId]) || DRAWN[name];
  return Drawing ? <Drawing /> : null;
}

/**
 * A Smooth 3D icon. The default size is 1.2em, so it grows with the button's text.
 * In a round icon button that is about 60% of the button.
 */
export function UiIcon({ name, size = "1.2em", className, style }: { name: UiIconName; size?: number | string; className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flex: "none", overflow: "visible", ...style }}
      aria-hidden="true"
      focusable="false"
    >
      <UiDrawing name={name} />
    </svg>
  );
}

/** Every icon name. The dev picture page uses it. */
export const UI_ICON_NAMES = Object.keys({ ...FROM_PICS, ...DRAWN }) as UiIconName[];
