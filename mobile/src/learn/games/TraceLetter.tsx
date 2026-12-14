import { useMemo, useRef, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Svg, { Circle, G, Line, Path, Text as SvgText } from "react-native-svg";
import { T } from "@/components/ui";
import { LETTER_WORDS } from "@learn/data/alphabet";
import { generate } from "@learn/games/trace-letter/generator";
import { BASE, MID, STROKES, TAIL, TOP, type Pt, type Stroke } from "@learn/games/trace-letter/strokes";
import { advance, canStart, isDot, resample, slipped, strokeDone } from "@learn/games/trace-letter/trace";
import { sounds } from "../sounds";
import { notify } from "../notify";
import { C, Pic, RoundDots } from "../ui";

export default function TraceLetter({ seed, difficulty, onDone }: { seed: number; difficulty: number; onDone: (r: { mistakes: number }) => void }) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [round, setRound] = useState(0);
  // Slips are normal when tracing. Two slips count as one mistake.
  const slips = useRef(0);
  const letter = puzzle.letters[round];

  const finish = () => {
    notify(`You wrote ${letter === letter.toUpperCase() ? "big" : "small"} ${letter}!`, true, 1400);
    setTimeout(() => {
      if (round + 1 >= puzzle.letters.length) onDone({ mistakes: Math.floor(slips.current / 2) });
      else setRound(round + 1);
    }, 1300);
  };

  return (
    <>
      <RoundDots total={puzzle.letters.length} done={round} />
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <T w={700} style={{ fontSize: 48, lineHeight: 56, color: C.orange }}>{letter}</T>
        <Pic id={LETTER_WORDS[letter.toUpperCase()][0]} size={46} />
      </View>
      <Board key={round} strokes={STROKES[letter]} tail={letter === letter.toLowerCase()} faint={puzzle.faint} tol={puzzle.tol} onSlip={() => (slips.current += 1)} onFinish={finish} />
    </>
  );
}

const toD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

function Board({ strokes, tail, faint, tol, onSlip, onFinish }: { strokes: Stroke[]; tail: boolean; faint: boolean; tol: number; onSlip: () => void; onFinish: () => void }) {
  const paths = useMemo(() => strokes.map((s) => resample(s)), [strokes]);
  const [cur, setCur] = useState(0);
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const curRef = useRef(0);
  const dragging = useRef(false);
  const finished = useRef(false);
  const { width, height } = useWindowDimensions();
  const vh = tail ? 122 : 100;
  const boardH = Math.min(560, Math.max(250, height - 330), ((width - 32) * vh) / 100);
  const scale = boardH / vh;
  const boardW = 100 * scale;

  const endStroke = () => {
    dragging.current = false;
    const n = curRef.current + 1;
    curRef.current = n;
    atRef.current = 0;
    setCur(n);
    setAt(0);
    if (n >= strokes.length) {
      finished.current = true;
      sounds.good();
      onFinish();
    } else sounds.pop();
  };

  const move = (p: Pt) => {
    if (!dragging.current || finished.current) return;
    const pts = paths[curRef.current];
    if (slipped(pts, atRef.current, p, tol)) {
      dragging.current = false;
      onSlip();
      sounds.oops();
      notify(atRef.current === 0 ? "Oops! Start at the green dot." : "Oops! Go on from the orange dot.");
      return;
    }
    const n = advance(pts, atRef.current, p, tol);
    if (n !== atRef.current) {
      atRef.current = n;
      setAt(n);
      if (strokeDone(pts, n)) endStroke();
    }
  };

  const down = (p: Pt) => {
    if (finished.current) return;
    const pts = paths[curRef.current];
    if (isDot(strokes[curRef.current])) {
      if (canStart(pts, 0, p, tol)) endStroke();
      else notify("Tap the green dot.");
      return;
    }
    if (!canStart(pts, atRef.current, p, tol)) return notify(atRef.current === 0 ? "Start at the green dot." : "Go on from the orange dot.");
    dragging.current = true;
    move(p);
  };

  const box = (e: { x: number; y: number }) => ({ x: e.x / scale, y: e.y / scale });
  const touch = usePanGesture({
    runOnJS: true,
    minDistance: 0,
    shouldCancelWhenOutside: false,
    onBegin: (e) => {
      down(box(e));
    },
    onUpdate: (e) => {
      move(box(e));
    },
    onFinalize: () => {
      dragging.current = false;
    },
  });

  const roadW = faint ? 11 : 14;
  const stroke = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const rule = (y: number, color: string, dash?: string) => <Line x1={2} x2={98} y1={y} y2={y} stroke={color} strokeWidth={0.7} strokeDasharray={dash} />;
  const num = (p: Pt, text: number, color: string, size: number) => (
    <SvgText x={p.x} y={p.y + size * 0.35} fill={color} fontSize={size} fontWeight="800" textAnchor="middle">{text}</SvgText>
  );

  return (
    <GestureDetector gesture={touch}>
      <View collapsable={false} style={{ width: boardW, height: boardH, backgroundColor: C.card, borderRadius: 24, boxShadow: "0 6px 0 rgba(58,46,87,0.14)" }}>
        <Svg width={boardW} height={boardH} viewBox={`0 0 100 ${vh}`}>
          {rule(TOP, "#bae6fd")}
          {rule(MID, "#bae6fd", "3 2.5")}
          {rule(BASE, "#93c5fd")}
          {tail && rule(TAIL, "#bae6fd", "3 2.5")}
          {paths.map((pts, i) => {
            const s = pts[0];
            if (isDot(strokes[i]))
              return (
                <G key={i}>
                  <Circle cx={s.x} cy={s.y} r={roadW / 2} fill="#e4e5f0" />
                  {i < cur && <Circle cx={s.x} cy={s.y} r={4.5} fill={C.go} />}
                  {i === cur && <Circle cx={s.x} cy={s.y} r={5} fill={C.go} stroke="#fff" strokeWidth={1.2} />}
                </G>
              );
            const d = toD(pts);
            return (
              <G key={i}>
                <Path d={d} {...stroke} stroke={faint ? "#f1f1f8" : "#e4e5f0"} strokeWidth={roadW} />
                {!faint && i >= cur && <Path d={d} {...stroke} stroke="#a8a29e" strokeWidth={2.6} strokeDasharray="0.1 4.4" />}
                {i < cur && <Path d={d} {...stroke} stroke={C.go} strokeWidth={9} />}
                {i === cur && at > 0 && <Path d={toD(pts.slice(0, at + 1))} {...stroke} stroke={C.go} strokeWidth={9} />}
                {i > cur && !faint && (
                  <G>
                    {/* A white patch, or the grey number is lost among the grey dots. */}
                    <Circle cx={s.x} cy={s.y} r={5} fill="#fff" stroke="#a8a29e" strokeWidth={0.8} />
                    {num(s, i + 1, "#78716c", 6)}
                  </G>
                )}
              </G>
            );
          })}
          {cur < paths.length && !isDot(strokes[cur]) && (
            <G>
              {at === 0 && <Arrow pts={paths[cur]} />}
              <Circle cx={paths[cur][0].x} cy={paths[cur][0].y} r={5.5} fill={C.go} stroke="#fff" strokeWidth={1.2} />
              {num(paths[cur][0], cur + 1, "#fff", 6.5)}
              {at > 0 && <Circle cx={paths[cur][at].x} cy={paths[cur][at].y} r={5.5} fill={C.orange} stroke="#fff" strokeWidth={1.5} />}
            </G>
          )}
        </Svg>
      </View>
    </GestureDetector>
  );
}

/** A small arrow that shows which way to go. It sits just after the start. */
function Arrow({ pts }: { pts: Pt[] }) {
  const a = pts[Math.min(5, pts.length - 1)];
  const b = pts[Math.min(13, pts.length - 1)];
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  return (
    <G transform={`translate(${b.x} ${b.y}) rotate(${ang})`}>
      <Path d="M-7 0H0M-3.5 -3.5L0 0L-3.5 3.5" fill="none" stroke="#f97316" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}
