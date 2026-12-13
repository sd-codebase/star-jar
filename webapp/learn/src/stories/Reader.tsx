import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, Navigate, useParams } from "react-router";
import { motion } from "motion/react";
import { useStories } from "./library";
import { saveShowPics, savedShowPics, saveSize, savedSize, SceneView, SIZES, TapText, useOnScreen } from "./parts";
import { Pic } from "../art/Pic";
import { SoundToggle } from "../app/SoundToggle";
import { UiIcon } from "../art/soft3d/UiIcon";
import { getSpeed, setSpeed, SPEEDS, stopSpeaking } from "../shared/speak";
import { sounds } from "../shared/sounds";
import { saveStoryRead } from "../shared/offline-store";
import { useChild } from "../shared/ChildContext";
import { notify } from "../shared/notify";
import { useNarrator } from "./narrate";
import "./stories.css";

/** How far down the page you have read, from 0 to 1. */
function useScrolled(): number {
  const [f, setF] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setF(max > 0 ? Math.min(1, window.scrollY / max) : 1);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return f;
}

/** The last card. When it comes on screen, the story counts as read. */
function TheEnd({ id }: { id: string }) {
  const childId = useChild().id;
  const [ref, on] = useOnScreen<HTMLDivElement>();
  const cheered = useRef("");
  useEffect(() => {
    if (!on || cheered.current === id) return;
    cheered.current = id; // cheer once per story, not each time you scroll past
    saveStoryRead(childId, id);
    sounds.win();
  }, [on, id, childId]);
  const stories = useStories();
  const i = stories.findIndex((s) => s.id === id);
  const next = stories[(i + 1) % stories.length];
  return (
    <div ref={ref} className={`st-end ${on ? "live" : ""}`}>
      <p className="st-end-stars" aria-hidden="true">⭐ ⭐ ⭐</p>
      <p className="st-end-title">The End</p>
      <div className="st-end-btns">
        <button type="button" className="big-btn soft" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ⬆ Read again
        </button>
        <Link to={`/stories/${next.id}`} className="big-btn go">
          <Pic id={next.pic} size="1.2em" decorative /> Next story
        </Link>
      </div>
      <Link to="/stories" className="st-end-lib">
        📚 Back to the library
      </Link>
    </div>
  );
}

/**
 * One story, the whole thing on one long page. You scroll to read.
 * Each part has a moving picture, then a paragraph. Tap any word to hear it.
 */
export function Reader() {
  const { storyId } = useParams();
  const story = useStories().find((s) => s.id === storyId);
  const [said, setSaid] = useState<{ key: string; n: number } | null>(null);
  const [size, setSize] = useState(savedSize);
  const [pics, setPics] = useState(savedShowPics);
  const togglePics = () => {
    setPics(!pics);
    saveShowPics(!pics);
  };
  const scrolled = useScrolled();
  const narrator = useNarrator(story);
  const [speed, setSpeedState] = useState(getSpeed);
  const nextSpeed = () => {
    const n = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length];
    setSpeed(n);
    setSpeedState(n);
  };
  const speedLabel = speed === 1 ? "Normal" : `${speed}×`;
  const { spot, playing } = narrator;

  // Keep the sentence being read on screen.
  useEffect(() => {
    if (!spot) return;
    const el = document.querySelector(".st-word.reading");
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > window.innerHeight - 110) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [spot]);

  // A new story starts at the top. Stop talking when you leave.
  useEffect(() => {
    window.scrollTo(0, 0);
    setSaid(null);
    return stopSpeaking;
  }, [storyId]);

  if (!story) return <Navigate to="/stories" replace />;

  const bigger = () => {
    const n = SIZES[(SIZES.indexOf(size) + 1) % SIZES.length];
    setSize(n);
    saveSize(n);
  };
  const say = (key: string) => {
    // A tapped word wins. "Read to me" pauses, and goes on from the same sentence later.
    if (playing) narrator.pause();
    setSaid((s) => ({ key, n: (s?.n ?? 0) + 1 }));
  };
  const readToMe = () => {
    if (playing) return narrator.pause();
    if (!narrator.start()) notify("Turn the sound on 🔊 to hear the story.");
  };

  return (
    <div className="st-reader" style={{ "--book": story.color, "--read-size": size } as CSSProperties}>
      <header className="st-bar">
        <Link to="/stories" className="icon-btn" aria-label="Back to the library">
          <UiIcon name="back" />
        </Link>
        <p className="st-bar-title">{story.title}</p>
        <button type="button" className="icon-btn st-size" onClick={bigger} aria-label={`Text size ${SIZES.indexOf(size) + 1} of ${SIZES.length}. Tap to change.`} title="Text size">
          <span className="st-size-aa" aria-hidden="true">
            <small>A</small>A
          </span>
          <span className="st-size-dots" aria-hidden="true">
            {SIZES.map((n) => (
              <i key={n} className={n <= size ? "on" : ""} />
            ))}
          </span>
        </button>
        <button
          type="button"
          className={`icon-btn st-pics ${pics ? "" : "off"}`}
          onClick={togglePics}
          aria-pressed={pics}
          aria-label={pics ? "Pictures are on. Tap to hide them." : "Pictures are off. Tap to show them."}
          title={pics ? "Hide pictures" : "Show pictures"}
        >
          <span aria-hidden="true">🖼️</span>
        </button>
        <SoundToggle />
        <span className="st-progress" style={{ transform: `scaleX(${scrolled})` }} aria-hidden="true" />
      </header>

      <article className="st-paper">
        <div className="st-cover">
          {pics && <SceneView scene={story.parts[0].scene} art={story.parts[0].art} svg={story.parts[0].svg} className="st-cover-scene" />}
          <TapText as="h1" text={story.title} part={-1} said={said} onSay={say} />
          <p className="st-cover-tip">👆 Tap a word to hear it · scroll down to read</p>
        </div>

        {story.parts.map((p, i) => (
          <motion.section
            key={`${story.id}-${i}`}
            className="st-part"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            {pics && i > 0 && <SceneView scene={p.scene} art={p.art} svg={p.svg} />}
            <TapText text={p.text} part={i} said={said} onSay={say} reading={spot?.part === i ? spot.sentence : null} />
          </motion.section>
        ))}

        <TheEnd id={story.id} />
      </article>

      <div className="st-dock">
        <button
          type="button"
          className={`st-speed ${speed < 1 ? "slow" : ""}`}
          onClick={nextSpeed}
          aria-label={`Talking speed ${speedLabel}. Tap to change.`}
          title="Talking speed"
        >
          <span className="st-speed-icon" aria-hidden="true">
            {speed === 1 ? "🐇" : "🐢"}
          </span>
          <span className="st-speed-text">
            <small>Speed</small>
            {speedLabel}
          </span>
        </button>
        {narrator.available && (
          <button
            type="button"
            className={`st-readme ${playing ? "on" : ""}`}
            onClick={readToMe}
            aria-pressed={playing}
            aria-label={playing ? "Pause the story" : spot ? "Go on reading the story" : "Read the story to me"}
          >
            <span className="st-readme-icon" aria-hidden="true">
              {playing ? "⏸" : "▶"}
            </span>
            <span>{playing ? "Pause" : spot ? "Go on" : "Read to me"}</span>
          </button>
        )}
      </div>
    </div>
  );
}
