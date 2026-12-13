import { useMemo } from "react";
import { motion } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { ChoiceButton, RoundDots, useChoice } from "../../shared/ui";
import { useRounds } from "../../shared/rounds";
import { notify } from "../../shared/notify";
import { Pic } from "../../art/Pic";
import { UiIcon } from "../../art/soft3d/UiIcon";
import "./style.css";

export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { scenes } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const { round, total, miss, next } = useRounds(scenes.length, onDone);
  const { stateOf, markRight, markWrong, reset, locked } = useChoice<"good" | "bad">();
  const s = scenes[round];
  const pick = (k: "good" | "bad") => {
    if (locked) return;
    if ((k === "good") === s.good) {
      markRight(k);
      notify(s.good ? "Yes! That is a good choice." : "Yes! That is not a good choice.", "success", 1100);
      void next(1200).then(reset);
    } else {
      miss();
      markWrong(k);
      notify(s.good ? "Look again. This one is kind and helpful." : "Look again. Is that kind or safe?", "error", 1500);
    }
  };
  return (
    <>
      <RoundDots total={total} done={round} />
      <motion.div key={round} className="gc-card" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <span className="gc-pics" aria-hidden="true">
          {s.pics.map((id, i) => (
            <Pic key={i} id={id} size="100%" decorative />
          ))}
        </span>
        <span className="gc-words">{s.words}</span>
      </motion.div>
      <div className="choices">
        <ChoiceButton state={stateOf("good")} onClick={() => pick("good")} label="Good choice" className="gc-btn good">
          <UiIcon name="thumb-up" size="1.3em" /> <span>Good</span>
        </ChoiceButton>
        <ChoiceButton state={stateOf("bad")} onClick={() => pick("bad")} label="Not a good choice" className="gc-btn bad">
          <UiIcon name="thumb-down" size="1.3em" /> <span>Not good</span>
        </ChoiceButton>
      </div>
    </>
  );
}
