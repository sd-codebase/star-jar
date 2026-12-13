import { useMemo } from "react";
import type { PlayProps } from "../types";
import { generate, type MatchRound } from "./generator";
import { AnalogClock, DigitalClock } from "./Clock";
import { fmt, same, words, type ClockLevel, type Time } from "./time";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const puzzle = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(puzzle.rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <MatchTask key={round} r={puzzle.rounds[round]} lv={puzzle.level} onMiss={miss} onSolved={() => void next(1500)} />
    </>
  );
}

function MatchTask({ r, lv, onMiss, onSolved }: { r: MatchRound; lv: ClockLevel; onMiss: () => void; onSolved: () => void }) {
  const choice = useChoice<string>();
  const pick = (t: Time) => {
    if (choice.locked) return;
    if (same(t, r.time)) {
      choice.markRight(fmt(t));
      notify(`${fmt(r.time)} is ${words(r.time)}.`, "success", 1800);
      onSolved();
    } else {
      onMiss();
      choice.markWrong(fmt(t));
    }
  };
  const toDigital = r.ask === "toDigital";
  return (
    <>
      <div className={`play-card cm-ask ${toDigital ? "analog" : "digital"}`}>
        {toDigital ? <AnalogClock time={r.time} ring={lv.ring} strap={lv.ring === "off"} className="cm-big" /> : <DigitalClock time={r.time} showWords={lv.words} />}
      </div>
      <div className={`choices cm-choices ${toDigital ? "digital" : "analog"}`}>
        {r.choices.map((t) => (
          <ChoiceButton key={fmt(t)} state={choice.stateOf(fmt(t))} onClick={() => pick(t)} className={toDigital ? "cm-digi" : "cm-face"} label={toDigital ? fmt(t) : `A clock showing ${fmt(t)}`}>
            {toDigital ? <DigitalClock time={t} small /> : <AnalogClock time={t} ring={lv.ring === "on" ? "faint" : "off"} className="cm-small" label="" />}
          </ChoiceButton>
        ))}
      </div>
    </>
  );
}
