import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, NUMBER_WORDS, type SpotKind } from "./generator";
import { DiceFace, TenFrame, filled } from "../../shared/TenFrame";
import { Pic } from "../../art/Pic";
import { SortBoard } from "../../shared/SortBoard";
import { RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

/** N shown as dots, a dice, a ten frame, a domino, or N small pictures. Dots and pictures sit in rows of up to 5. */
function Count({ n, thing, kind }: { n: number; thing: string | null; kind: SpotKind }) {
  if (kind === "dice") return <DiceFace n={n} size="calc(46px * var(--fit))" />;
  if (kind === "frame") return <TenFrame on={filled(n)} small color="#f97316" />;
  if (kind === "domino") {
    // Split the number into two halves, like a domino. Each half holds up to 6.
    const left = Math.min(6, Math.ceil(n / 2));
    return (
      <span className="nc-domino" aria-hidden="true">
        <DiceFace n={left} size="calc(36px * var(--fit))" />
        {n - left > 0 ? <DiceFace n={n - left} size="calc(36px * var(--fit))" /> : <span className="nc-blank" />}
      </span>
    );
  }
  return (
    <span className="nc-count" aria-hidden="true">
      {Array.from({ length: n }, (_, i) =>
        thing && kind === "thing" ? <Pic key={i} id={thing} size={22} decorative /> : <span key={i} className="nc-dot" />,
      )}
    </span>
  );
}

/** The number card: "3" and "Three". */
function Card({ n, digit }: { n: number; digit: boolean }) {
  return (
    <span className="nc-card">
      {digit && <b>{n}</b>}
      <span>{NUMBER_WORDS[n]}</span>
    </span>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  const r = puzzle.rounds[round];
  // Spots go from small to big, like the book. The cards in the tray are mixed up.
  const zones = useMemo(() => [...r.numbers].sort((a, b) => a - b), [r]);
  return (
    <>
      <RoundDots total={total} done={round} />
      <SortBoard
        key={round}
        cols={2}
        items={r.numbers.map((n) => ({ id: String(n), label: NUMBER_WORDS[n], view: <Card n={n} digit={puzzle.showDigit} /> }))}
        zones={zones.map((n) => ({ id: String(n), label: `${n} things`, head: <Count n={n} thing={r.thing} kind={r.kinds[n]} /> }))}
        fits={(item, zone) => item === zone}
        wrongText={(item) => `${item.label}? Count again.`}
        miss={miss}
        onFinish={() => {
          notify("Good counting!", "success", 1300);
          void next(1300);
        }}
      />
    </>
  );
}
