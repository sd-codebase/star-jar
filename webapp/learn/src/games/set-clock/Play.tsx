import { useMemo, useRef, useState, type PointerEvent } from "react";
import type { PlayProps } from "../types";
import { generate, moveMinute } from "./generator";
import { AnalogClock, DigitalClock } from "../clock-match/Clock";
import { fmt, hourAngle, minuteAngle, same, words, type ClockLevel, type Time } from "../clock-match/time";
import { BigButton, RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { sounds } from "../../shared/sounds";
import "../clock-match/style.css";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.times.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SetTask key={round} goal={puzzle.times[round]} lv={puzzle.level} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

const gap = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

function SetTask({ goal, lv, onMiss, onSolved }: { goal: Time; lv: ClockLevel; onMiss: () => void; onSolved: () => void }) {
  const [t, setT] = useState<Time>({ h: 12, m: 0 });
  const [solved, setSolved] = useState(false);
  const tRef = useRef(t);
  const grab = useRef<"hour" | "minute" | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const set = (n: Time) => {
    if (n.h !== tRef.current.h || n.m !== tRef.current.m) sounds.pop();
    tRef.current = n;
    setT(n);
  };

  /** Where the finger is: angle from 12 (clockwise) and distance from the middle, in clock units. */
  const where = (e: PointerEvent<SVGSVGElement>) => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const dx = p.x - 100, dy = p.y - 100;
    return { deg: ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360, r: Math.hypot(dx, dy) };
  };

  const moveTo = (deg: number) => {
    const cur = tRef.current;
    if (grab.current === "minute") {
      const m = (Math.round(deg / 6 / lv.snap) * lv.snap) % 60;
      set(moveMinute(cur, m));
    } else if (grab.current === "hour") {
      // The hour hand also leans with the minutes. Take that off before rounding to a number.
      const h = Math.round((deg - cur.m * 0.5) / 30);
      set({ h: ((h % 12) + 12) % 12 || 12, m: cur.m });
    }
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (solved) return;
    const w = where(e);
    if (!w || w.r > 100) return;
    const cur = tRef.current;
    const dm = gap(w.deg, minuteAngle(cur)), dh = gap(w.deg, hourAngle(cur));
    // Near the middle, or right on the hour hand: the hour hand. Otherwise the minute hand.
    grab.current = w.r < 50 || (dh < 20 && dh < dm) ? "hour" : "minute";
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* Some browsers refuse capture. Dragging still works on the clock. */
    }
    moveTo(w.deg);
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!grab.current) return;
    const w = where(e);
    if (w) moveTo(w.deg);
  };
  const onUp = () => {
    grab.current = null;
  };

  const step = (dh: number, dm: number) => {
    if (solved) return;
    const cur = tRef.current;
    if (dm) set(moveMinute(cur, (cur.m + dm + 60) % 60));
    else set({ h: ((cur.h - 1 + dh + 12) % 12) + 1, m: cur.m });
  };

  const check = () => {
    if (solved) return;
    if (same(t, goal)) {
      setSolved(true);
      sounds.good();
      notify(`Yes! ${fmt(goal)} is ${words(goal)}.`, "success", 1800);
      onSolved();
      return;
    }
    onMiss();
    sounds.oops();
    if (t.h !== goal.h && t.m !== goal.m) notify("Not yet. Move both hands.", "warning", 2000);
    else if (t.m !== goal.m) notify(`The long blue hand shows the minutes. For :${String(goal.m).padStart(2, "0")}, point it at ${goal.m === 0 ? 12 : goal.m / 5}.`, "warning", 2600);
    else notify(`The short red hand shows the hour. Point it at ${goal.h}.`, "warning", 2400);
  };

  return (
    <>
      <div className="play-card sc-goal">
        <DigitalClock time={goal} showWords={lv.words} />
      </div>
      <div className="sc-clock-wrap">
        <AnalogClock
          time={t}
          ring={lv.ring}
          svgRef={svgRef}
          className={`sc-clock ${solved ? "solved" : ""}`}
          label={`Your clock shows ${fmt(t)}. Drag the hands.`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
        />
        <div className="sc-steps">
          <span className="sc-step hour">
            <button type="button" onClick={() => step(-1, 0)} aria-label="Hour back">−</button>
            <b>hour</b>
            <button type="button" onClick={() => step(1, 0)} aria-label="Hour on">+</button>
          </span>
          <span className="sc-step minute">
            <button type="button" onClick={() => step(0, -lv.snap)} aria-label="Minutes back">−</button>
            <b>minutes</b>
            <button type="button" onClick={() => step(0, lv.snap)} aria-label="Minutes on">+</button>
          </span>
        </div>
      </div>
      <BigButton className="go sc-check" onClick={check} disabled={solved} aria-label="Check">
        ✔
      </BigButton>
    </>
  );
}
