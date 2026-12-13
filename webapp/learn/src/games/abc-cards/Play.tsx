import { useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import type { PlayProps } from "../types";
import { generate } from "./generator";
import { LETTER_WORDS } from "../../data/alphabet";
import { Pic, picLabel } from "../../art/Pic";
import { RoundDots } from "../../shared/ui";
import { sounds } from "../../shared/sounds";
import "./style.css";
import { UiIcon } from "../../art/soft3d/UiIcon";

/** Look-and-learn. Swipe or tap the arrows. Tap the picture to see another word for the letter. */
export function Play({ seed, difficulty, onDone }: PlayProps) {
  const { letters } = useMemo(() => generate(seed, difficulty), [seed, difficulty]);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [wordIdx, setWordIdx] = useState(0);
  const letter = letters[i];
  const words = LETTER_WORDS[letter];
  const word = words[wordIdx % words.length];
  const label = picLabel(word);
  const last = i === letters.length - 1;

  const go = (d: 1 | -1) => {
    if (d === 1 && last) {
      sounds.win();
      onDone({ mistakes: 0 });
      return;
    }
    const n = i + d;
    if (n < 0) return;
    sounds.tap();
    setDir(d);
    setI(n);
    setWordIdx(0);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70) go(1);
    else if (info.offset.x > 70) go(-1);
  };

  return (
    <>
      <RoundDots total={letters.length} done={i} />
      <div className="ac-stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={letter}
            className="ac-card"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={onDragEnd}
            initial={{ x: dir * 120, opacity: 0, rotate: dir * 4 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: dir * -120, opacity: 0, rotate: dir * -4 }}
            transition={{ duration: 0.25 }}
          >
            <div className="ac-letters">
              {letter}
              <span>{letter.toLowerCase()}</span>
            </div>
            <button
              type="button"
              className="ac-pic"
              onClick={() => {
                sounds.pop();
                setWordIdx((w) => w + 1);
              }}
              aria-label={`${label}. Tap to see another picture.`}
            >
              <AnimatePresence mode="wait">
                <motion.span key={word} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.18 }}>
                  <Pic id={word} size="min(170px, 40vw)" decorative />
                </motion.span>
              </AnimatePresence>
            </button>
            <div className="ac-word">
              <b>{label[0]}</b>
              {label.slice(1)}
            </div>
            {words.length > 1 && <div className="ac-more"><UiIcon name="tap" size="1.4em" /> {(wordIdx % words.length) + 1} / {words.length}</div>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="ac-nav">
        <button type="button" className="big-btn ac-btn" onClick={() => go(-1)} disabled={i === 0} aria-label="Back">
          ◀
        </button>
        <button type="button" className={`big-btn ac-btn ${last ? "go" : ""}`} onClick={() => go(1)} aria-label={last ? "Done" : "Next"}>
          {last ? "Done ✓" : "▶"}
        </button>
      </div>
    </>
  );
}
