import { useEffect, useRef, useState, type CSSProperties } from "react";
import { sentenceOfWords } from "./narrate";
import type { Scene } from "./data";
import { Pic } from "../art/Pic";
import { STORY_ART } from "./art";
import { notify } from "../shared/notify";
import { loadSettings } from "../shared/settings";
import { speakWord } from "../shared/speak";

/** True while the element is on screen. Used to run the pictures only when you can see them. */
export function useOnScreen<T extends Element>(margin = "0px") {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setOn(true);
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, on] as const;
}

/** A moving picture. The pictures move only while the scene is on screen. */
export function SceneView({ scene, art, svg, className = "" }: { scene: Scene; art?: string; svg?: string; className?: string }) {
  const [ref, on] = useOnScreen<HTMLDivElement>();
  const Drawn = art ? STORY_ART[art] : undefined;
  // Markup from our own publish script (scripts/publish-stories.mjs).
  if (svg) return <div ref={ref} className={`st-scene st-drawn ${on ? "live" : ""} ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
  if (Drawn)
    return (
      <div ref={ref} className={`st-scene st-drawn ${on ? "live" : ""} ${className}`} aria-hidden="true">
        <Drawn />
      </div>
    );
  return (
    <div ref={ref} className={`st-scene st-${scene.place} ${on ? "live" : ""} ${className}`} aria-hidden="true">
      {scene.actors.map((a, i) => (
        <span
          key={i}
          className={`st-actor st-${a.move}`}
          style={{ left: `${a.x}%`, top: `${a.y}%`, "--s": a.size ?? 1, animationDelay: `${i * 0.3}s` } as CSSProperties}
        >
          <Pic id={a.pic} size="100%" decorative />
        </span>
      ))}
    </div>
  );
}

let warned = false;

/** Says the word. If it cannot, tells the grown-up why (once). */
function hear(word: string) {
  if (speakWord(word) || warned) return;
  warned = true;
  notify(loadSettings().soundOn ? "This device cannot read words out loud." : "Sound is off. Turn it on to hear the words.", "warning");
}

/**
 * A paragraph where every word can be tapped.
 * The tapped word lights up and the device says it at 0.6 speed.
 * `said` is the word lit now, as "part:index". `n` makes the glow start again on a second tap.
 */
export function TapText({
  text,
  part,
  said,
  onSay,
  as: Tag = "p",
  reading = null,
}: {
  text: string;
  part: number;
  said: { key: string; n: number } | null;
  onSay: (key: string) => void;
  /** "h1" for the story title. Its words can be tapped too. */
  as?: "p" | "h1";
  /** "Read to me" is reading this sentence of the text now (counted from 0). Its words glow. */
  reading?: number | null;
}) {
  let w = 0;
  const sentenceOf = reading == null ? null : sentenceOfWords(text);
  return (
    <Tag className={Tag === "p" ? "st-text" : "st-title"}>
      {text.split(/(\s+)/).map((bit, i) => {
        if (!bit.trim()) return bit;
        const n = w++;
        const key = `${part}:${n}`;
        const lit = said?.key === key;
        const read = sentenceOf !== null && sentenceOf[n] === reading;
        return (
          <span
            key={lit ? `${i}-${said.n}` : i}
            role="button"
            tabIndex={0}
            className={`st-word${lit ? " lit" : ""}${read ? " reading" : ""}`}
            onClick={() => {
              onSay(key);
              hear(bit);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSay(key);
                hear(bit);
              }
            }}
          >
            {bit}
          </span>
        );
      })}
    </Tag>
  );
}

// ---------- Text size. 3 sizes. Kept on this device. ----------

const SIZE_KEY = "kg_story_size";
export const SIZES = [1, 1.2, 1.45];

export function savedSize(): number {
  try {
    const n = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(n) ? n : SIZES[1];
  } catch {
    return SIZES[1];
  }
}

export function saveSize(n: number): void {
  try {
    localStorage.setItem(SIZE_KEY, String(n));
  } catch {
    /* storage blocked */
  }
}

// ---------- Show or hide the pictures. Kept on this device. ----------

const PICS_KEY = "kg_story_pics";

export function savedShowPics(): boolean {
  try {
    return localStorage.getItem(PICS_KEY) !== "off";
  } catch {
    return true;
  }
}

export function saveShowPics(on: boolean): void {
  try {
    localStorage.setItem(PICS_KEY, on ? "on" : "off");
  } catch {
    /* private window: just do not remember */
  }
}
