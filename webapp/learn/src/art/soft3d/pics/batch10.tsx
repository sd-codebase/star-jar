import { useId, type FC, type ReactNode } from "react";
import { Box, Circle, Eyes, INK, Oval, PAL, Part, Shine, type Tone } from "../kit";

/** Shared leg for all four-legged animals. Ends on the ground. */
function Leg({ x, top, c, w = 10, bottom = 88 }: { x: number; top: number; c: Tone; w?: number; bottom?: number }) {
  return <Box x={x} y={top} w={w} h={bottom - top} r={w / 2} c={c} />;
}

/** A wheel like the car wheels. */
function Wheel({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <Circle cx={x} cy={y} r={r} c="black" />
      <circle cx={x} cy={y} r={r * 0.36} fill="#c6cbd6" />
    </g>
  );
}

/** A thick rounded bar from one point to another. */
function Tube({ x1, y1, x2, y2, w, c }: { x1: number; y1: number; x2: number; y2: number; w: number; c: Tone }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI - 90;
  return <Box x={x1 - w / 2} y={y1 - w / 2} w={w} h={len + w} r={w / 2} c={c} t={`rotate(${deg.toFixed(2)} ${x1} ${y1})`} />;
}

/** Draw children only inside a shape. */
function Clip({ d, children }: { d: string; children: ReactNode }) {
  const id = "b10c" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
}

/** An eye with a white ring, for dark faces. */
function WhiteEye({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={3.6 * s} fill="#fff" />
      <ellipse cx={x} cy={y + 0.3} rx={2 * s} ry={2.5 * s} fill={INK} />
    </g>
  );
}

/** A crab-like pincer that points left. */
function Claw({ x, y, c, s = 1 }: { x: number; y: number; c: Tone; s?: number }) {
  const d =
    "M10 -1 C10 -8 2 -11 -6 -9 C-12 -8 -16 -5 -17 -1 L-6 -2 C-4 -2 -4 1 -6 1 L-17 2 C-15 7 -10 10 -3 10 C5 10 10 6 10 -1 Z";
  return <Part d={d} c={c} t={`translate(${x} ${y}) scale(${s})`} />;
}

/** Blue sea along the bottom, for boats. */
const SEA = "M4 80 Q11 75 18 80 Q25 85 32 80 Q39 75 46 80 Q53 85 60 80 Q67 75 74 80 Q81 85 88 80 Q92 77 96 79 L96 88 L4 88 Z";

/** The car body shape from the approved car. */
const CAR =
  "M8 66 C8 54 14 48 24 46 L32 30 C34 26 38 24 44 24 L62 24 C68 24 72 27 75 32 L82 46 C90 48 94 54 94 66 Q51 71 8 66 Z";

const MIRROR = "translate(100 0) scale(-1 1)";

export const DRAWINGS: Record<string, FC> = {
  baseball: () => (
    <g>
      <Circle cx={50} cy={51} r={36} c="white" />
      <g fill="none" stroke={PAL.red[0]}>
        <path d="M27 23 C40 38 40 64 27 79" strokeWidth="8" strokeDasharray="2.2 4.6" />
        <path d="M73 23 C60 38 60 64 73 79" strokeWidth="8" strokeDasharray="2.2 4.6" />
      </g>
      <g fill="none" stroke={PAL.red[2]} strokeWidth="2.4" strokeLinecap="round">
        <path d="M27 23 C40 38 40 64 27 79" />
        <path d="M73 23 C60 38 60 64 73 79" />
      </g>
      <Shine x={50} y={26} r={6} />
    </g>
  ),
  volleyball: () => {
    const ball = "M14 51 A36 36 0 1 1 86 51 A36 36 0 1 1 14 51 Z";
    const rot = (x: number, y: number, a: number) => {
      const r = (a * Math.PI) / 180;
      const dx = x - 50;
      const dy = y - 51;
      return `${(50 + dx * Math.cos(r) - dy * Math.sin(r)).toFixed(2)} ${(51 + dx * Math.sin(r) + dy * Math.cos(r)).toFixed(2)}`;
    };
    const spoke = (a: number) => `M50 51 C${rot(56, 38, a)} ${rot(70, 26, a)} ${rot(96, 26, a)}`;
    const wedge = (a: number) =>
      `${spoke(a)} L${rot(50 + 80, 51, a + 30)} L${rot(96, 26, a + 120)} C${rot(70, 26, a + 120)} ${rot(56, 38, a + 120)} 50 51 Z`;
    return (
      <g>
        <Circle cx={50} cy={51} r={36} c="white" />
        <Clip d={ball}>
          <Part d={wedge(0)} c="blue" />
          <Part d={wedge(120)} c="yellow" />
          <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
            {[0, 120, 240].map((a) => (
              <path key={a} d={spoke(a)} />
            ))}
          </g>
          <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
            {[0, 120, 240].map((a) => (
              <path key={a} d={`M${rot(60, 56, a)} C${rot(72, 46, a)} ${rot(84, 46, a)} ${rot(96, 50, a)}`} />
            ))}
          </g>
        </Clip>
        <Shine x={34} y={30} r={6} />
      </g>
    );
  },
  "rugby-ball": () => (
    <g transform="rotate(-30 50 52)">
      <Part d="M6 52 C20 24 80 24 94 52 C80 80 20 80 6 52 Z" c="brown" />
      <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
        <path d="M21 37 C24 46 24 58 21 67" />
        <path d="M79 37 C76 46 76 58 79 67" />
      </g>
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path d="M36 44 L64 44" />
        <path d="M40 39 L40 49 M46 39 L46 49 M52 39 L52 49 M58 39 L58 49" />
      </g>
      <Shine x={34} y={36} r={5} />
    </g>
  ),
  tractor: () => (
    <g>
      <Box x={64} y={24} w={6} h={24} r={3} c="black" />
      <Box x={40} y={46} w={50} h={26} r={8} c="green" />
      <g fill={PAL.green[2]}>
        <rect x="80" y="51" width="6" height="3" rx="1.5" />
        <rect x="80" y="57" width="6" height="3" rx="1.5" />
        <rect x="80" y="63" width="6" height="3" rx="1.5" />
      </g>
      <Part d="M18 66 L18 24 C18 19 21 16 26 16 L50 16 C55 16 58 19 58 24 L58 66 Z" c="green" />
      <Box x={14} y={10} w={48} h={9} r={4.5} c="red" />
      <rect x="24" y="22" width="28" height="20" rx="3" fill="#e6f3ff" />
      <Wheel x={32} y={67} r={21} />
      <Wheel x={77} y={77} r={11} />
    </g>
  ),
  "fire-engine": () => (
    <g>
      <Box x={6} y={36} w={62} h={38} r={6} c="red" />
      <Part d="M64 40 L80 40 C84 40 86 42 88 46 L93 57 L93 70 Q93 74 89 74 L64 74 Z" c="red" />
      <path d="M70 45 L79 45 C81 45 82 46 83 48 L86 57 L70 57 Z" fill="#e6f3ff" />
      <Box x={70} y={31} w={12} h={9} r={4} c="blue" />
      <g fill={PAL.red[2]}>
        <rect x="12" y="42" width="14" height="12" rx="2.5" />
        <rect x="30" y="42" width="14" height="12" rx="2.5" />
        <rect x="48" y="42" width="14" height="12" rx="2.5" />
      </g>
      <rect x="6" y="60" width="87" height="5" fill="#fff" />
      <Box x={8} y={18} w={58} h={5} r={2.5} c="grey" />
      <Box x={8} y={28} w={58} h={5} r={2.5} c="grey" />
      <g fill={PAL.grey[2]}>
        {[14, 23, 32, 41, 50, 59].map((x) => (
          <rect key={x} x={x} y="22" width="3" height="7" />
        ))}
      </g>
      <Box x={30} y={30} w={6} h={8} r={2} c="grey" />
      <Wheel x={24} y={76} r={11} />
      <Wheel x={76} y={76} r={11} />
    </g>
  ),
  "t-rex": () => (
    <g>
      <Part d="M62 50 C76 54 86 66 92 84 C80 82 66 78 56 70 Z" c="green" />
      <Box x={36} y={62} w={13} h={26} r={6} c="green" />
      <Box x={55} y={62} w={13} h={26} r={6} c="green" />
      <Oval cx={54} cy={56} rx={21} ry={18} c="green" />
      <Oval cx={47} cy={62} rx={11} ry={11} c="lime" />
      <Part d="M36 26 L56 20 C62 32 62 44 58 50 L42 54 C38 44 36 36 36 26 Z" c="green" />
      <Part d="M42 50 C36 50 31 54 30 59 C33 60 37 58 41 57 Z" c="green" />
      <Box x={14} y={29} w={32} h={11} r={5.5} c="green" />
      <g fill="#fff">
        <path d="M18 30 L21 35 L24 30 Z M26 30 L29 35 L32 30 Z M34 30 L37 35 L40 30 Z" />
        <path d="M20 31 L23 27 L26 31 Z M28 31 L31 27 L34 31 Z M36 31 L39 27 L42 31 Z" />
      </g>
      <Box x={10} y={8} w={50} h={22} r={11} c="green" />
      <g fill="#fff">
        <path d="M16 30 L19 35 L22 30 Z M24 30 L27 35 L30 30 Z M32 30 L35 35 L38 30 Z M40 30 L43 35 L46 30 Z" />
      </g>
      <ellipse cx="42" cy="16" rx="3.2" ry="4" fill={INK} />
      <ellipse cx="15" cy="15" rx="1.6" ry="1.2" fill={PAL.green[2]} />
    </g>
  ),
  hibiscus: () => (
    <g>
      <Part d="M48 70 C36 62 18 66 12 78 C24 86 40 82 48 70 Z" c="green" />
      <Part d="M52 70 C64 62 82 66 88 78 C76 86 60 82 52 70 Z" c="green" />
      {[0, 72, 144, 216, 288].map((a) => (
        <Oval key={a} cx={50} cy={28} rx={17} ry={19} c="red" t={`rotate(${a} 50 46)`} />
      ))}
      <g stroke={PAL.red[2]} strokeWidth="2" strokeLinecap="round" opacity="0.6">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d="M50 40 L50 20" transform={`rotate(${a} 50 46)`} />
        ))}
      </g>
      <circle cx="50" cy="46" r="8" fill={PAL.red[2]} />
      <Tube x1={50} y1={46} x2={74} y2={18} w={4} c="yellow" />
      <g fill={PAL.orange[0]}>
        <circle cx="75" cy="15" r="3.2" />
        <circle cx="70" cy="14" r="2.6" />
        <circle cx="78" cy="20" r="2.6" />
        <circle cx="71" cy="20" r="2.4" />
      </g>
    </g>
  ),
  cupcake: () => (
    <g>
      <Part d="M22 58 L78 58 L69 88 L31 88 Z" c="teal" />
      <g stroke={PAL.teal[2]} strokeWidth="2.5" strokeLinecap="round">
        <path d="M32 62 L36 86 M41 62 L43 86 M50 62 L50 86 M59 62 L57 86 M68 62 L64 86" />
      </g>
      <Oval cx={50} cy={57} rx={31} ry={10} c="pink" />
      <Oval cx={50} cy={46} rx={25} ry={10} c="pink" />
      <Oval cx={50} cy={36} rx={17} ry={9} c="pink" />
      <g>
        <rect x="30" y="52" width="6" height="2.6" rx="1.3" fill={PAL.yellow[0]} transform="rotate(-30 33 53)" />
        <rect x="58" y="54" width="6" height="2.6" rx="1.3" fill={PAL.blue[0]} transform="rotate(25 61 55)" />
        <rect x="42" y="42" width="6" height="2.6" rx="1.3" fill={PAL.green[0]} transform="rotate(20 45 43)" />
        <rect x="62" y="42" width="6" height="2.6" rx="1.3" fill={PAL.yellow[0]} transform="rotate(-20 65 43)" />
        <rect x="46" y="32" width="6" height="2.6" rx="1.3" fill={PAL.blue[0]} transform="rotate(-35 49 33)" />
      </g>
      <path d="M52 22 C52 16 56 12 60 10" fill="none" stroke={PAL.brown[0]} strokeWidth="2.5" strokeLinecap="round" />
      <Circle cx={50} cy={24} r={7.5} c="red" />
      <Shine x={47} y={21} r={2.6} />
    </g>
  ),
  "bar-chart": () => (
    <g>
      <Box x={20} y={54} w={14} h={30} r={4} c="red" />
      <Box x={38} y={36} w={14} h={48} r={4} c="orange" />
      <Box x={56} y={46} w={14} h={38} r={4} c="green" />
      <Box x={74} y={16} w={14} h={68} r={4} c="blue" />
      <Box x={10} y={10} w={6} h={76} r={3} c="grey" />
      <Box x={10} y={80} w={82} h={6} r={3} c="grey" />
    </g>
  ),
  hippo: () => (
    <g>
      <Box x={89} y={52} w={4} h={10} r={2} c="purple" />
      {[30, 44, 64, 78].map((x) => (
        <Leg key={x} x={x - 6} top={66} c="purple" w={12} />
      ))}
      <Oval cx={60} cy={57} rx={31} ry={22} c="purple" />
      <Oval cx={24} cy={20} rx={4.5} ry={5.5} c="purple" />
      <Oval cx={42} cy={20} rx={4.5} ry={5.5} c="purple" />
      <Oval cx={33} cy={36} rx={16} ry={14} c="purple" />
      <Box x={6} y={36} w={46} h={32} r={16} c="purple" />
      <g fill={PAL.purple[2]}>
        <ellipse cx="16" cy="45" rx="2.6" ry="3.4" />
        <ellipse cx="27" cy="45" rx="2.6" ry="3.4" />
      </g>
      <path d="M12 60 Q29 64 46 60" fill="none" stroke={PAL.purple[2]} strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#fff">
        <rect x="16" y="59" width="4" height="5" rx="1.5" />
        <rect x="38" y="59" width="4" height="5" rx="1.5" />
      </g>
      <Eyes x={33} y={29} gap={13} s={0.7} />
    </g>
  ),
  rhino: () => (
    <g>
      <path d="M88 48 C92 52 92 58 90 62" fill="none" stroke={PAL.grey[2]} strokeWidth="3" strokeLinecap="round" />
      {[38, 50, 68, 80].map((x) => (
        <Leg key={x} x={x - 6} top={62} c="grey" w={12} />
      ))}
      <Oval cx={62} cy={54} rx={29} ry={20} c="grey" />
      <path d="M54 37 Q48 54 54 72" fill="none" stroke={PAL.grey[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Part d="M40 34 L44 22 L50 34 Z" c="grey" />
      <Part d="M48 38 C38 32 24 36 16 48 C10 56 12 66 22 68 L46 68 C52 60 52 46 48 38 Z" c="grey" />
      <Part d="M13 54 C8 44 8 30 13 16 C19 28 24 40 26 50 Z" c="tan" />
      <Part d="M29 42 C28 36 29 31 32 27 C35 31 37 37 37 41 Z" c="tan" />
      <ellipse cx="36" cy="48" rx="2.6" ry="3.3" fill={INK} />
      <ellipse cx="16" cy="61" rx="1.6" ry="2.2" fill={PAL.grey[2]} />
    </g>
  ),
  leopard: () => {
    const spot = (x: number, y: number, s = 1) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r={3.6 * s} fill="none" stroke={INK} strokeWidth={2.2 * s} strokeDasharray={`${4.6 * s} ${2 * s}`} />
        <circle cx={x} cy={y} r={1.6 * s} fill={PAL.orange[0]} />
      </g>
    );
    return (
      <g>
        {[32, 45, 66, 79].map((x) => (
          <Box key={x} x={x - 5} y={66} w={10} h={22} r={5} c="yellow" />
        ))}
        <Part d="M84 56 C94 50 96 36 90 26 C88 23 84 25 85 29 C88 38 85 46 79 51 Z" c="yellow" />
        <Oval cx={58} cy={58} rx={31} ry={20} c="yellow" />
        {spot(50, 48)}
        {spot(62, 44)}
        {spot(74, 48)}
        {spot(56, 60)}
        {spot(70, 62)}
        {spot(82, 58, 0.8)}
        {spot(44, 62, 0.8)}
        {spot(89, 34, 0.7)}
        <g fill={INK}>
          <circle cx="32" cy="78" r="1.8" />
          <circle cx="79" cy="76" r="1.8" />
          <circle cx="66" cy="80" r="1.8" />
        </g>
        <Circle cx={17} cy={29} r={6} c="yellow" />
        <Circle cx={43} cy={29} r={6} c="yellow" />
        <Circle cx={30} cy={45} r={19} c="yellow" />
        <g fill={INK}>
          <circle cx="22" cy="32" r="1.7" />
          <circle cx="30" cy="30" r="1.7" />
          <circle cx="38" cy="32" r="1.7" />
          <circle cx="16" cy="44" r="1.6" />
          <circle cx="44" cy="44" r="1.6" />
        </g>
        <Oval cx={30} cy={54} rx={10} ry={7} c="white" />
        <path d="M27 50 L33 50 L30 53.5 Z" fill={PAL.pink[2]} />
        <Eyes x={30} y={42} gap={14} s={0.8} />
      </g>
    );
  },
  raccoon: () => (
    <g>
      <g transform="rotate(28 78 62)">
        <Oval cx={78} cy={62} rx={10} ry={25} c="grey" />
        <g fill={PAL.black[0]}>
          <rect x="66" y="44" width="24" height="6" />
          <rect x="66" y="56" width="24" height="6" />
          <rect x="66" y="68" width="24" height="6" />
        </g>
        <Clip d="M68 62 A10 25 0 1 1 88 62 A10 25 0 1 1 68 62 Z">
          <rect x="60" y="78" width="40" height="12" fill={PAL.black[0]} />
        </Clip>
      </g>
      <Part d="M28 88 C22 68 30 54 50 54 C70 54 78 68 72 88 Q50 93 28 88 Z" c="grey" />
      <Oval cx={50} cy={74} rx={11} ry={12} c="white" />
      <Part d="M27 32 L28 10 L44 20 Z M73 32 L72 10 L56 20 Z" c="grey" />
      <path d="M31 25 L31 15 L39 21 Z M69 25 L69 15 L61 21 Z" fill={PAL.black[0]} />
      <Part d="M27 36 C27 20 38 14 50 14 C62 14 73 20 73 36 C73 52 62 58 50 58 C38 58 27 52 27 36 Z" c="grey" />
      <path d="M33 27 C40 24 46 26 50 30 C54 26 60 24 67 27" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 36 C29 28 40 28 50 34 C60 28 71 28 73 36 C73 42 64 45 58 43 L50 40 L42 43 C36 45 27 42 27 36 Z" fill={PAL.black[0]} />
      <WhiteEye x={40} y={36} />
      <WhiteEye x={60} y={36} />
      <Oval cx={50} cy={48} rx={10} ry={7} c="white" />
      <ellipse cx="50" cy="44.5" rx="3.8" ry="2.8" fill={INK} />
    </g>
  ),
  bison: () => (
    <g>
      <path d="M86 50 C91 56 91 64 88 70" fill="none" stroke={PAL.brown[2]} strokeWidth="2.6" strokeLinecap="round" />
      <Leg x={64} top={62} c="brown" w={8} />
      <Leg x={76} top={62} c="brown" w={8} />
      <Part d="M50 46 C62 42 80 46 86 54 C90 62 84 70 74 70 L52 70 Z" c="brown" />
      <Leg x={30} top={66} c="black" w={10} />
      <Leg x={44} top={66} c="black" w={10} />
      <Part d="M14 60 C12 40 22 16 40 10 C54 6 62 22 62 40 C62 54 60 66 54 74 L28 76 C20 72 16 66 14 60 Z" c="black" />
      <g fill="none" stroke={PAL.black[1]} strokeWidth="2.2" strokeLinecap="round">
        <path d="M30 24 q3 -3 6 0 M44 18 q3 -3 6 0 M50 32 q3 -3 6 0 M36 38 q3 -3 6 0 M48 48 q3 -3 6 0 M34 54 q3 -3 6 0 M50 62 q3 -3 6 0" />
      </g>
      <Part d="M10 70 C8 78 12 86 18 88 C22 82 24 76 22 70 Z" c="black" />
      <Part d="M8 56 C3 54 2 48 5 44 C6 48 8 51 12 52 Z M28 56 C33 54 34 48 31 44 C30 48 28 51 24 52 Z" c="white" />
      <Oval cx={17} cy={64} rx={11} ry={13} c="black" />
      <Oval cx={16} cy={72} rx={7.5} ry={5.5} c="brown" />
      <WhiteEye x={12} y={60} s={0.75} />
      <WhiteEye x={22} y={60} s={0.75} />
      <g fill={INK}>
        <ellipse cx="13.5" cy="72.5" rx="1.3" ry="1.7" />
        <ellipse cx="18.5" cy="72.5" rx="1.3" ry="1.7" />
      </g>
    </g>
  ),
  worm: () => {
    const segs = Array.from({ length: 11 }, (_, i) => ({
      x: 84 - i * 6.6,
      y: 71 + 7 * Math.sin(i * 0.85 + 0.6),
      r: i === 10 ? 11.5 : 9.4,
    }));
    const head = segs[10];
    return (
      <g>
        {segs.map((s, i) => (
          <Circle key={i} cx={s.x} cy={s.y} r={s.r} c={i === 4 || i === 5 ? "red" : "pink"} />
        ))}
        <Eyes x={head.x + 1} y={head.y - 2} gap={9} s={0.6} />
      </g>
    );
  },
  mosquito: () => (
    <g>
      <g fill="none" stroke={PAL.black[0]} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M42 56 L30 70 L22 88" />
        <path d="M48 58 L48 72 L42 88" />
        <path d="M54 56 L66 70 L74 88" />
        <path d="M28 46 C22 40 18 32 18 26" />
        <path d="M30 44 C28 36 28 30 30 24" />
        <path d="M24 52 L8 66" strokeWidth="2.2" />
      </g>
      <Oval cx={58} cy={30} rx={7} ry={21} c="glass" t="rotate(28 58 50)" />
      <Oval cx={62} cy={32} rx={6} ry={18} c="glass" t="rotate(52 58 50)" />
      <g transform="rotate(-18 70 50)">
        <Oval cx={70} cy={50} rx={20} ry={6.5} c="grey" />
        <g fill={PAL.black[0]}>
          <rect x="60" y="43" width="4" height="14" />
          <rect x="68" y="43" width="4" height="14" />
          <rect x="76" y="43" width="4" height="14" />
        </g>
      </g>
      <Oval cx={46} cy={52} rx={10} ry={9} c="black" />
      <Circle cx={30} cy={49} r={7.5} c="black" />
      <WhiteEye x={28} y={48} s={0.75} />
    </g>
  ),
  "cricket-bug": () => (
    <g>
      <g fill="none" stroke={PAL.green[2]} strokeWidth="2.2" strokeLinecap="round">
        <path d="M18 54 C26 22 56 12 90 18" />
        <path d="M22 52 C34 28 56 22 84 28" />
      </g>
      <g fill="none" stroke={PAL.green[2]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 70 L24 80 L18 88" />
        <path d="M42 72 L42 80 L36 88" />
        <path d="M80 38 L88 86 L80 88" strokeWidth="4" />
      </g>
      <Oval cx={52} cy={66} rx={29} ry={12} c="green" />
      <Part d="M34 58 C50 50 72 52 88 64 C72 68 50 66 34 62 Z" c="lime" />
      <Oval cx={64} cy={52} rx={20} ry={7} c="green" t="rotate(-32 64 52)" />
      <g stroke={PAL.green[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M54 56 L60 52 M60 52 L66 48 M66 47 L72 43" opacity="0.7" />
      </g>
      <Oval cx={22} cy={63} rx={11} ry={12} c="green" />
      <ellipse cx="18" cy="59" rx="3" ry="3.8" fill={INK} />
    </g>
  ),
  scorpion: () => (
    <g>
      <g fill="none" stroke={PAL.orange[2]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 76 L30 82 L28 88 M44 78 L40 88 M52 78 L52 88 M60 76 L64 88" />
        <path d="M34 72 L24 64 M32 78 L22 82" strokeWidth="4.5" />
      </g>
      {[
        [76, 70, 8],
        [84, 60, 7.5],
        [88, 48, 7],
        [87, 36, 6.6],
        [81, 26, 6.2],
        [72, 20, 5.8],
      ].map(([x, y, r]) => (
        <Circle key={y} cx={x} cy={y} r={r} c="orange" />
      ))}
      <Part d="M67 16 C60 17 56 22 57 30 C60 27 64 25 69 24 Z" c="black" />
      <Oval cx={52} cy={72} rx={25} ry={11} c="orange" />
      <g stroke={PAL.orange[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M46 63 L46 81 M56 62 L56 82 M66 64 L66 80" />
      </g>
      <Claw x={20} y={62} c="orange" s={0.95} />
      <Claw x={18} y={82} c="orange" s={0.8} />
      <Oval cx={32} cy={72} rx={9} ry={8} c="orange" />
      <ellipse cx="30" cy="68" rx="2.2" ry="2.8" fill={INK} />
      <ellipse cx="36" cy="68" rx="2.2" ry="2.8" fill={INK} />
    </g>
  ),
  beetle: () => (
    <g>
      <g fill="none" stroke={PAL.black[0]} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 44 L22 40 L16 30" />
        <path d="M32 60 L18 60 L10 66" />
        <path d="M36 74 L22 80 L18 88" />
        <path d="M64 44 L78 40 L84 30" />
        <path d="M68 60 L82 60 L90 66" />
        <path d="M64 74 L78 80 L82 88" />
        <path d="M46 16 C42 10 38 8 34 8" strokeWidth="2.5" />
        <path d="M54 16 C58 10 62 8 66 8" strokeWidth="2.5" />
      </g>
      <Circle cx={50} cy={22} r={9} c="black" />
      <Oval cx={50} cy={35} rx={16} ry={9} c="black" />
      <Part d="M50 42 C30 42 25 56 27 68 C29 82 42 88 50 88 C58 88 71 82 73 68 C75 56 70 42 50 42 Z" c="teal" />
      <path d="M50 44 L50 86" stroke={PAL.teal[2]} strokeWidth="2.5" strokeLinecap="round" />
      <Shine x={38} y={56} r={6} />
      <Shine x={62} y={56} r={4} />
    </g>
  ),
  fly: () => (
    <g>
      <g fill="none" stroke={PAL.black[0]} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 62 L30 76 L26 88" />
        <path d="M48 64 L48 88" />
        <path d="M58 64 L66 76 L70 88" />
      </g>
      <Oval cx={62} cy={28} rx={10} ry={22} c="glass" t="rotate(35 58 48)" />
      <Oval cx={66} cy={32} rx={9} ry={19} c="glass" t="rotate(62 58 48)" />
      <g fill="none" stroke={PAL.blue[1]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M58 46 L68 26 M58 46 L76 34" />
      </g>
      <Oval cx={62} cy={56} rx={20} ry={15} c="black" />
      <Circle cx={42} cy={52} r={12} c="black" />
      <Circle cx={26} cy={52} r={12} c="black" />
      <Oval cx={23} cy={49} rx={8.5} ry={9.5} c="red" />
      <circle cx="20" cy="45" r="2.4" fill="#fff" opacity="0.7" />
      <g stroke={PAL.black[0]} strokeWidth="2" strokeLinecap="round">
        <path d="M38 40 L36 35 M44 40 L45 35 M60 42 L60 38" />
      </g>
    </g>
  ),
  "tropical-fish": () => {
    const body = "M8 50 C14 28 38 20 56 24 C70 28 76 40 76 50 C76 60 70 72 56 76 C38 80 14 72 8 50 Z";
    return (
      <g>
        <Part d="M70 50 C80 36 90 30 94 32 C91 44 91 56 94 68 C90 70 80 64 70 50 Z" c="yellow" />
        <Part d="M30 30 C34 10 56 6 70 32 Z" c="yellow" />
        <Part d="M32 70 C36 86 56 90 66 70 Z" c="yellow" />
        <Part d={body} c="blue" />
        <Clip d={body}>
          <path d="M30 18 C38 36 38 62 30 84 L40 84 C48 62 48 36 40 18 Z" fill={PAL.yellow[0]} />
          <path d="M54 18 C62 36 62 62 54 84 L63 84 C71 62 71 36 63 18 Z" fill={PAL.yellow[0]} />
        </Clip>
        <WhiteEye x={20} y={45} s={1.1} />
        <path d="M9 53 Q12 55 15 53" fill="none" stroke={PAL.blue[2]} strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  },
  blowfish: () => (
    <g>
      {Array.from({ length: 16 }, (_, i) => i * 22.5)
        .filter((a) => a < 230 || a > 310)
        .map((a) => (
          <Part key={a} d="M45 23 L48 12 L51 23 Z" c="brown" t={`rotate(${a} 48 50)`} />
        ))}
      <Part d="M74 50 C83 39 91 35 95 37 C92 45 92 55 95 63 C91 65 83 61 74 50 Z" c="orange" />
      <Oval cx={48} cy={50} rx={31} ry={29} c="tan" />
      <Part d="M22 62 C28 78 68 80 76 62 C66 70 32 70 22 62 Z" c="white" />
      <g fill={PAL.brown[0]}>
        <circle cx="46" cy="30" r="2.4" />
        <circle cx="60" cy="34" r="2.4" />
        <circle cx="52" cy="44" r="2.4" />
        <circle cx="66" cy="48" r="2.4" />
        <circle cx="38" cy="54" r="2.4" />
      </g>
      <Part d="M50 56 C58 48 68 50 70 54 C66 62 56 64 50 56 Z" c="orange" />
      <WhiteEye x={30} y={40} s={1.3} />
      <Oval cx={18} cy={54} rx={4} ry={4.5} c="orange" />
      <ellipse cx="17" cy="54" rx="2" ry="2.6" fill={PAL.orange[2]} />
    </g>
  ),
  "polar-bear": () => (
    <g>
      <Part d="M6 76 L94 76 L88 88 L12 88 Z" c="blue" />
      <path d="M8 76 L92 76 L90 80 L10 80 Z" fill="#e6f3ff" />
      {[36, 48, 68, 80].map((x) => (
        <Leg key={x} x={x - 6} top={56} c="white" w={12} bottom={78} />
      ))}
      <Oval cx={62} cy={52} rx={29} ry={19} c="white" />
      <Circle cx={36} cy={28} r={6} c="white" />
      <circle cx="36" cy="28" r="3" fill={PAL.grey[1]} />
      <Part d="M48 58 C48 44 42 30 30 30 C22 30 18 36 14 40 C8 42 6 48 9 52 C12 55 18 54 24 54 C30 56 38 60 48 58 Z" c="white" />
      <ellipse cx="9" cy="45" rx="3.6" ry="3" fill={INK} />
      <ellipse cx="27" cy="39" rx="2.8" ry="3.6" fill={INK} />
    </g>
  ),
  badger: () => (
    <g>
      <Part d="M86 56 C92 56 94 62 90 66 Z" c="grey" />
      {[38, 50, 68, 80].map((x) => (
        <Leg key={x} x={x - 5} top={68} c="black" w={10} />
      ))}
      <Oval cx={60} cy={62} rx={30} ry={16} c="grey" />
      <Circle cx={14} cy={44} r={5.5} c="white" />
      <Circle cx={42} cy={44} r={5.5} c="white" />
      <Part d="M28 40 C42 40 46 52 44 62 C42 74 34 82 28 82 C22 82 14 74 12 62 C10 52 14 40 28 40 Z" c="white" />
      <Clip d="M28 40 C42 40 46 52 44 62 C42 74 34 82 28 82 C22 82 14 74 12 62 C10 52 14 40 28 40 Z">
        <path d="M14 40 L24 40 C24 54 26 66 28 78 C22 70 16 56 14 40 Z" fill={PAL.black[0]} />
        <path d="M42 40 L32 40 C32 54 30 66 28 78 C34 70 40 56 42 40 Z" fill={PAL.black[0]} />
      </Clip>
      <WhiteEye x={21} y={56} s={0.85} />
      <WhiteEye x={35} y={56} s={0.85} />
      <ellipse cx="28" cy="77" rx="4.2" ry="3.2" fill={INK} />
    </g>
  ),
  beaver: () => (
    <g>
      <Oval cx={76} cy={81} rx={17} ry={7} c="black" t="rotate(-8 76 81)" />
      <g stroke={PAL.black[1]} strokeWidth="1.6" strokeLinecap="round">
        <path d="M66 78 L72 86 M72 76 L78 85 M78 75 L84 84 M64 84 L84 76" />
      </g>
      <Part d="M30 88 C24 70 30 46 50 44 C68 42 76 60 72 80 C70 88 60 88 50 88 Z" c="brown" />
      <Oval cx={44} cy={70} rx={10} ry={14} c="tan" />
      <Oval cx={36} cy={86} rx={8} ry={3.5} c="black" />
      <Oval cx={58} cy={86} rx={8} ry={3.5} c="black" />
      <Circle cx={42} cy={20} r={5} c="brown" />
      <Circle cx={36} cy={34} r={17} c="brown" />
      <Oval cx={24} cy={42} rx={11} ry={9} c="tan" />
      <rect x="17" y="47" width="11" height="11" rx="2.5" fill={PAL.orange[0]} />
      <path d="M22.5 47 L22.5 58" stroke={PAL.orange[2]} strokeWidth="1.6" />
      <ellipse cx="17" cy="38" rx="4" ry="3" fill={INK} />
      <ellipse cx="34" cy="28" rx="2.8" ry="3.5" fill={INK} />
      <Oval cx={34} cy={62} rx={6} ry={4} c="brown" t="rotate(-30 34 62)" />
    </g>
  ),
  hamster: () => (
    <g>
      <Circle cx={30} cy={24} r={8} c="orange" />
      <Circle cx={70} cy={24} r={8} c="orange" />
      <circle cx="30" cy="24" r="4.5" fill={PAL.pink[1]} />
      <circle cx="70" cy="24" r="4.5" fill={PAL.pink[1]} />
      <Part d="M50 18 C72 18 86 36 86 56 C86 76 72 88 50 88 C28 88 14 76 14 56 C14 36 28 18 50 18 Z" c="orange" />
      <Oval cx={50} cy={72} rx={22} ry={16} c="white" />
      <Oval cx={30} cy={52} rx={12} ry={10} c="white" />
      <Oval cx={70} cy={52} rx={12} ry={10} c="white" />
      <Eyes x={50} y={40} gap={22} s={0.85} />
      <path d="M47 48 L53 48 L50 51.5 Z" fill={PAL.pink[2]} />
      <Oval cx={50} cy={67} rx={3.6} ry={6} c="black" />
      <path d="M50 62 L50 72" stroke={PAL.white[0]} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <Oval cx={45} cy={68} rx={4.5} ry={3.5} c="pink" />
      <Oval cx={55} cy={68} rx={4.5} ry={3.5} c="pink" />
      <Oval cx={38} cy={86} rx={7} ry={3} c="pink" />
      <Oval cx={62} cy={86} rx={7} ry={3} c="pink" />
    </g>
  ),
  lizard: () => {
    const legs = "M44 30 L33 26 L28 16 L33 14 L37 21 L45 24 Z M44 60 L32 64 L27 74 L32 76 L36 69 L45 66 Z";
    return (
      <g>
        <Part d={legs} c="lime" />
        <Part d={legs} c="lime" t={MIRROR} />
        <g fill={PAL.lime[2]}>
          <circle cx="27" cy="14" r="2.6" />
          <circle cx="32" cy="12" r="2.4" />
          <circle cx="25" cy="75" r="2.6" />
          <circle cx="30" cy="78" r="2.4" />
          <circle cx="73" cy="14" r="2.6" />
          <circle cx="68" cy="12" r="2.4" />
          <circle cx="75" cy="75" r="2.6" />
          <circle cx="70" cy="78" r="2.4" />
        </g>
        <Part d="M44 64 C46 76 54 84 66 86 C76 87 84 82 84 74 C84 68 78 66 76 70 C78 76 72 80 66 78 C58 76 54 70 56 62 Z" c="lime" />
        <Oval cx={50} cy={45} rx={10} ry={22} c="lime" />
        <Oval cx={50} cy={18} rx={9} ry={11} c="lime" />
        <g fill={PAL.green[0]}>
          <circle cx="50" cy="34" r="2.6" />
          <circle cx="50" cy="44" r="3" />
          <circle cx="50" cy="55" r="2.6" />
        </g>
        <ellipse cx="44" cy="17" rx="2.4" ry="3" fill={INK} />
        <ellipse cx="56" cy="17" rx="2.4" ry="3" fill={INK} />
      </g>
    );
  },
  ox: () => (
    <g>
      <path d="M86 42 C91 50 90 60 88 68" fill="none" stroke={PAL.orange[2]} strokeWidth="2.6" strokeLinecap="round" />
      <Oval cx={88} cy={70} rx={3} ry={4.5} c="black" />
      {[34, 46, 68, 79].map((x) => (
        <g key={x}>
          <Leg x={x - 5} top={60} c="orange" w={10} />
          <rect x={x - 5} y={82} width={10} height={6} rx={3} fill={PAL.black[0]} />
        </g>
      ))}
      <Box x={26} y={34} w={64} h={34} r={16} c="orange" />
      <Part d="M17 41 C6 44 0 34 3 18 C6 26 10 31 18 31 Z" c="tan" />
      <Part d="M31 41 C42 44 48 34 45 18 C42 26 38 31 30 31 Z" c="tan" />
      <Oval cx={10} cy={44} rx={6} ry={3.5} c="orange" t="rotate(-20 10 44)" />
      <Oval cx={38} cy={44} rx={6} ry={3.5} c="orange" t="rotate(20 38 44)" />
      <Oval cx={24} cy={50} rx={12} ry={16} c="orange" />
      <Oval cx={24} cy={61} rx={10} ry={7} c="tan" />
      <g fill={PAL.brown[2]}>
        <ellipse cx="20.5" cy="61" rx="1.8" ry="2.4" />
        <ellipse cx="27.5" cy="61" rx="1.8" ry="2.4" />
      </g>
      <Eyes x={24} y={47} gap={11} s={0.65} />
      <path d="M40 34 C38 50 42 66 48 66 C54 66 58 50 56 34" fill="none" stroke={PAL.brown[0]} strokeWidth="3.6" strokeLinecap="round" />
      <Box x={36} y={29} w={24} h={9} r={4} c="brown" />
    </g>
  ),
  boar: () => (
    <g>
      {[32, 44, 66, 78].map((x) => (
        <Box key={x} x={x - 4.5} y={66} w={9} h={22} r={4.5} c="brown" />
      ))}
      <path d="M86 52 C92 52 92 60 88 62" fill="none" stroke={PAL.brown[2]} strokeWidth="3" strokeLinecap="round" />
      <Oval cx={58} cy={58} rx={31} ry={21} c="brown" />
      <Part d="M32 44 L36 32 L40 40 L45 29 L49 38 L54 28 L58 38 L63 30 L66 39 L71 33 L72 42 C60 40 44 40 32 48 Z" c="black" />
      <Part d="M34 34 L36 22 L44 32 Z" c="brown" />
      <Part d="M46 40 C36 34 22 38 16 48 L8 56 C5 60 7 66 12 66 L36 70 C46 64 50 52 46 40 Z" c="brown" />
      <Oval cx={9} cy={60} rx={4.5} ry={7} c="tan" />
      <g fill={PAL.brown[2]}>
        <ellipse cx="8" cy="57" rx="1.2" ry="1.8" />
        <ellipse cx="8" cy="63" rx="1.2" ry="1.8" />
      </g>
      <Part d="M18 66 C14 60 16 52 22 50 C21 55 21 60 22 66 Z" c="white" />
      <ellipse cx="28" cy="48" rx="2.6" ry="3.3" fill={INK} />
    </g>
  ),
  ram: () => (
    <g>
      {[36, 48, 66, 78].map((x) => (
        <Box key={x} x={x - 4.5} y={64} w={9} h={24} r={4.5} c="tan" />
      ))}
      <Part
        d="M30 52 C26 42 34 34 42 38 C44 30 54 28 58 34 C62 28 72 30 74 36 C82 34 90 42 86 50 C92 56 88 66 80 66 C78 72 68 74 64 70 C58 76 48 74 46 68 C38 72 28 66 32 60 C26 58 26 54 30 52 Z"
        c="white"
      />
      <Oval cx={20} cy={34} rx={9} ry={6} c="white" />
      <Oval cx={22} cy={50} rx={11} ry={15} c="tan" />
      <Part
        d="M19 40 A16 16 0 1 1 50 40 A16 16 0 1 1 19 40 Z M28 40 A6.5 6.5 0 1 0 41 40 A6.5 6.5 0 1 0 28 40 Z"
        c="brown"
      />
      <Part d="M22 46 C18 52 18 58 22 62 C24 58 26 54 28 50 Z" c="brown" />
      <g fill="none" stroke={PAL.brown[2]} strokeWidth="2" strokeLinecap="round">
        <path d="M44 28 C50 34 50 46 44 52" />
        <path d="M30 26 C24 30 22 36 22 42" />
      </g>
      <ellipse cx="18" cy="46" rx="2.6" ry="3.3" fill={INK} />
      <g fill={PAL.tan[2]}>
        <ellipse cx="15" cy="60" rx="1.4" ry="1.8" />
        <ellipse cx="21" cy="61" rx="1.4" ry="1.8" />
      </g>
    </g>
  ),
  "hatching-chick": () => (
    <g>
      <Oval cx={28} cy={56} rx={7} ry={11} c="yellow" t="rotate(-35 28 56)" />
      <Oval cx={72} cy={56} rx={7} ry={11} c="yellow" t="rotate(35 72 56)" />
      <Circle cx={50} cy={44} r={21} c="yellow" />
      <Part d="M30 24 L36 30 L42 22 L48 30 L54 22 L60 30 L66 24 L68 26 C66 14 58 6 50 6 C40 6 32 14 30 24 Z" c="tan" t="rotate(-12 50 20)" />
      <Eyes x={50} y={40} gap={15} s={0.85} />
      <Part d="M45 47 L55 47 L50 54 Z" c="orange" />
      <Part d="M16 54 L24 62 L32 52 L41 62 L50 52 L59 62 L68 52 L76 62 L84 54 C86 74 72 88 50 88 C28 88 14 74 16 54 Z" c="tan" />
    </g>
  ),
  "police-car": () => (
    <g transform="translate(0 10)">
      <Box x={36} y={15} w={14} h={10} r={4} c="red" />
      <Box x={50} y={15} w={14} h={10} r={4} c="blue" />
      <Part d={CAR} c="navy" />
      <path d="M37 29 L50 29 L50 44 L30 44 Z M55 29 L64 29 C66 29 68 30 69 32 L75 44 L55 44 Z" fill="#e6f3ff" />
      <path d="M26 48 L80 48 L80 60 L24 60 Z" fill="#fff" />
      <path d="M52 49 L54 53 L58.5 53.4 L55 56.2 L56.2 60.4 L52 58 L47.8 60.4 L49 56.2 L45.5 53.4 L50 53 Z" fill={PAL.yellow[0]} transform="translate(0 -1) scale(1 0.92)" />
      <Wheel x={30} y={66} r={11} />
      <Wheel x={72} y={66} r={11} />
    </g>
  ),
  ambulance: () => (
    <g transform="translate(0 4)">
      <Box x={22} y={11} w={14} h={10} r={4} c="blue" />
      <Part d="M8 70 L8 32 C8 24 14 20 22 20 L64 20 C70 20 74 23 78 28 L90 46 C93 50 94 54 94 58 L94 70 Q51 75 8 70 Z" c="white" />
      <path d="M68 27 L75 27 C76 27 77 28 78 29 L87 43 L68 43 Z" fill="#c9e2fb" />
      <rect x="8" y="54" width="86" height="6" fill={PAL.red[0]} />
      <g fill={PAL.red[0]}>
        <rect x="31" y="26" width="9" height="25" rx="2" />
        <rect x="23" y="34" width="25" height="9" rx="2" />
      </g>
      <Wheel x={28} y={70} />
      <Wheel x={74} y={70} />
    </g>
  ),
  motorbike: () => (
    <g>
      <Tube x1={78} y1={72} x2={66} y2={34} w={5} c="grey" />
      <Part d="M8 70 C8 56 18 50 30 52 L36 58 C26 56 18 62 16 70 Z" c="red" />
      <Box x={14} y={58} w={26} h={5} r={2.5} c="grey" />
      <Part d="M30 62 C30 52 36 48 44 48 L66 48 C72 48 74 54 70 60 L64 70 L38 70 C33 70 30 66 30 62 Z" c="red" />
      <Box x={42} y={56} w={18} h={14} r={4} c="grey" />
      <Part d="M42 48 C46 36 62 34 68 44 L66 50 L44 51 Z" c="red" />
      <Box x={20} y={42} w={24} h={8} r={4} c="black" />
      <Tube x1={60} y1={30} x2={72} y2={34} w={5} c="black" />
      <Circle cx={78} cy={44} r={6} c="yellow" />
      <Wheel x={24} y={72} r={15} />
      <Wheel x={78} y={72} r={15} />
    </g>
  ),
  scooter: () => (
    <g>
      <Tube x1={76} y1={74} x2={68} y2={16} w={6} c="teal" />
      <Box x={54} y={11} w={28} h={7} r={3.5} c="black" />
      <Part d="M8 74 C8 64 16 60 26 62 L22 66 C16 66 12 70 12 74 Z" c="teal" />
      <Box x={14} y={64} w={66} h={9} r={4.5} c="teal" />
      <Wheel x={20} y={78} r={10} />
      <Wheel x={78} y={78} r={10} />
    </g>
  ),
  canoe: () => (
    <g>
      <Tube x1={32} y1={22} x2={62} y2={64} w={4.5} c="brown" />
      <Oval cx={28} cy={16} rx={7} ry={13} c="yellow" t="rotate(-36 28 16)" />
      <Part d="M4 50 C10 56 16 60 26 62 L74 62 C84 60 90 56 96 50 C94 74 76 86 50 86 C24 86 6 74 4 50 Z" c="orange" />
      <path d="M8 54 C24 66 76 66 92 54 C80 70 20 70 8 54 Z" fill={PAL.orange[2]} />
      <path d="M12 68 C30 76 70 76 88 68" fill="none" stroke={PAL.orange[1]} strokeWidth="2.5" strokeLinecap="round" />
      <Tube x1={62} y1={64} x2={70} y2={76} w={4.5} c="brown" />
    </g>
  ),
  speedboat: () => (
    <g>
      <Part d="M4 64 C8 54 18 52 22 58 C14 56 10 62 10 70 Z" c="blue" />
      <Part d="M46 54 L60 28 L68 28 L62 54 Z" c="glass" />
      <Part d="M20 54 C20 44 26 38 36 38 L56 38 L50 54 Z" c="red" />
      <Part d="M8 52 L95 52 C87 68 72 80 52 80 L18 80 C10 80 8 70 8 52 Z" c="white" />
      <path d="M10 61 L88 61 C86 64 84 66 82 67 L11 67 C10 65 10 63 10 61 Z" fill={PAL.red[0]} />
      <Part d={SEA} c="blue" />
    </g>
  ),
  ferry: () => (
    <g>
      <Box x={18} y={26} w={6} h={10} r={2} c="navy" />
      <Box x={10} y={34} w={24} h={28} r={4} c="white" />
      <rect x="13" y="39" width="18" height="8" rx="2" fill={PAL.blue[0]} />
      <g transform="translate(37 25) scale(0.44)">
        <Part d={CAR} c="red" />
        <path d="M37 29 L50 29 L50 44 L30 44 Z M55 29 L64 29 C66 29 68 30 69 32 L75 44 L55 44 Z" fill="#e6f3ff" />
        <Circle cx={30} cy={66} r={11} c="black" />
        <Circle cx={72} cy={66} r={11} c="black" />
      </g>
      <Part d="M80 62 L87 62 L94 40 L89 38 Z" c="grey" />
      <Part d="M4 60 L90 60 L84 80 L10 80 Z" c="yellow" />
      <rect x="6" y="66" width="80" height="4" fill={PAL.green[2]} />
      <Part d={SEA} c="blue" />
    </g>
  ),
  parachute: () => (
    <g>
      <g stroke={PAL.grey[2]} strokeWidth="1.8" strokeLinecap="round">
        <path d="M10 40 L46 70 M30 40 L47 69 M50 40 L50 68 M70 40 L53 69 M90 40 L54 70" />
      </g>
      <Part d="M8 40 C8 20 26 6 50 6 C74 6 92 20 92 40 Q81 33 71 40 Q60 33 50 40 Q40 33 29 40 Q19 33 8 40 Z" c="red" />
      <path d="M50 6 C38 12 30 24 29 40 Q34 36 40 37 C38 24 42 12 50 6 Z" fill="#fff" opacity="0.9" />
      <path d="M50 6 C62 12 70 24 71 40 Q66 36 60 37 C62 24 58 12 50 6 Z" fill="#fff" opacity="0.9" />
      <Box x={43} y={70} w={14} h={14} r={6} c="blue" />
      <Box x={44} y={80} w={5} h={8} r={2.5} c="navy" />
      <Box x={51} y={80} w={5} h={8} r={2.5} c="navy" />
      <Circle cx={50} cy={63} r={7.5} c="skin" />
      <Eyes x={50} y={63} gap={6} s={0.45} />
    </g>
  ),
  tram: () => (
    <g>
      <path d="M6 8 L94 8" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M50 24 L42 16 L50 8 L58 16 Z" fill="none" stroke={PAL.black[0]} strokeWidth="2.5" strokeLinejoin="round" />
      <Box x={40} y={20} w={20} h={6} r={3} c="black" />
      <Box x={8} y={24} w={84} h={52} r={12} c="green" />
      <rect x="8" y="32" width="84" height="24" fill={PAL.white[0]} />
      <g fill="#c9e2fb">
        {[13, 29, 45, 61, 77].map((x) => (
          <rect key={x} x={x} y="35" width="11" height="18" rx="3" />
        ))}
      </g>
      <rect x="8" y="62" width="84" height="4" fill={PAL.yellow[0]} />
      <Box x={4} y={83} w={92} h={5} r={2.5} c="grey" />
      <Wheel x={24} y={78} r={6} />
      <Wheel x={38} y={78} r={6} />
      <Wheel x={62} y={78} r={6} />
      <Wheel x={76} y={78} r={6} />
    </g>
  ),
};
