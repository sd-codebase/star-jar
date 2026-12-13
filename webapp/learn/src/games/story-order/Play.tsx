import { useMemo, useState } from "react";
import type { PlayProps } from "../types";
import { generate, type StoryRound } from "./generator";
import { OrderBoard } from "../../shared/OrderBoard";
import { Pic } from "../../art/Pic";
import { BigButton, RoundDots } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import "./style.css";

function Card({ pic, words }: { pic: string; words: string }) {
  return (
    <span className="ob-pw">
      <Pic id={pic} size="62%" decorative />
      <span className="ob-words">{words}</span>
    </span>
  );
}

/** First the child sees the story in order. Then the cards mix up. */
function Round({ r, seed, miss, onDone }: { r: StoryRound; seed: number; miss: () => void; onDone: () => void }) {
  const [look, setLook] = useState(true);
  const cards = useMemo(() => r.steps.map((s, i) => ({ id: `${i}`, label: s.words, view: <Card pic={s.pic} words={s.words} /> })), [r]);
  return (
    <>
      <p className="so-title">
        <Pic id={r.pic} size="1.6em" decorative /> {r.name}
      </p>
      {look ? (
        <>
          <ol className="so-strip">
            {r.steps.map((s, i) => (
              <li key={i}>
                <span className="ob-num">{i + 1}</span>
                <Card pic={s.pic} words={s.words} />
              </li>
            ))}
          </ol>
          <BigButton className="so-go" onClick={() => setLook(false)}>
            Ready! Mix them up ▶
          </BigButton>
        </>
      ) : (
        <OrderBoard cards={cards} seed={seed} miss={miss} wide wrongText={(n) => `What happens next? "${n.label}"`} onFinish={onDone} />
      )}
    </>
  );
}

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { rounds } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(rounds.length, onDone);
  return (
    <>
      <RoundDots total={total} done={round} />
      <Round
        key={round}
        r={rounds[round]}
        seed={seed + round}
        miss={miss}
        onDone={() => {
          notify("The end! Well told!", "success", 1300);
          void next(1400);
        }}
      />
    </>
  );
}
