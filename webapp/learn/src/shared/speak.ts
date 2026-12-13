import { loadSettings } from "./settings";
import CLIP_LIST from "../stories/word-audio.json";
import { libraryWordClip } from "../stories/library";

/**
 * Says one word out loud. Only the Story Library uses this. The child taps a word to hear it.
 * The rest of the app has no voice (removed on 2 Dec 2026).
 *
 * 1. A ready-made clip first: public/audio/words/<word>.mp3.
 *    Made once on a Mac with Indic Parler-TTS, voice "Mary", speed 0.85 (scripts/tts/make_words.py).
 *    It sounds the same on every device and works offline.
 * 2. No clip for the word? The device's own voice says it (speechSynthesis), Indian voice first.
 *
 * The sound toggle turns both off.
 */

/** Device voice speed. 0.6 = a bit slower than normal talk. The clips are slowed when they are made. */
export const WORD_RATE = 0.6;

/** Words that have a ready-made clip. */
const CLIPS = new Set<string>(CLIP_LIST);

/** The clip for a word, or null if there is none. */
export function clipFor(word: string): string | null {
  const key = cleanWord(word).toLowerCase();
  return libraryWordClip(key) ?? (CLIPS.has(key) ? `${import.meta.env.BASE_URL}audio/words/${key}.mp3` : null);
}

let player: HTMLAudioElement | null = null;

// ---------- Talking speed. The child picks it on the story page. Kept on this device. ----------

/** 1 = the clips as made. 0.85 and 0.7 are slower. The pitch stays the same. */
export const SPEEDS = [1, 0.85, 0.7] as const;
const SPEED_KEY = "kg_story_speed";
let speed: number = (() => {
  try {
    const n = Number(localStorage.getItem(SPEED_KEY));
    return (SPEEDS as readonly number[]).includes(n) ? n : 1;
  } catch {
    return 1;
  }
})();
const speedListeners = new Set<(n: number) => void>();

export const getSpeed = (): number => speed;

export function setSpeed(n: number): void {
  speed = n;
  try {
    localStorage.setItem(SPEED_KEY, String(n));
  } catch {
    /* storage blocked */
  }
  if (player) player.playbackRate = n;
  speedListeners.forEach((f) => f(n));
}

/** Call f when the speed changes. Returns a function that stops it. */
export function onSpeed(f: (n: number) => void): () => void {
  speedListeners.add(f);
  return () => speedListeners.delete(f);
}

/** Plays a clip at the chosen speed, with the pitch kept the same. */
export function clipAudio(src: string): HTMLAudioElement {
  const a = new Audio(src);
  a.preservesPitch = true;
  a.playbackRate = speed;
  return a;
}

let voice: SpeechSynthesisVoice | null = null;

function synth(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
}

type VoiceLike = Pick<SpeechSynthesisVoice, "name" | "lang" | "localService">;

const langOf = (v: VoiceLike) => v.lang.toLowerCase().replace("_", "-");

/** Voices that sound better than the plain ones on Edge, Chrome and Apple. */
const NICE = /natural|neural|online|enhanced|premium|google/i;

/**
 * Scores a voice. The highest score wins. 0 = do not use it.
 * 1. Indian English (en-IN). Like Rishi, Veena (Apple), Heera, Ravi, Neerja, Prabhat (Microsoft), Google English (India).
 * 2. A Hindi voice (hi-IN), like Lekha. It reads English words with an Indian accent too.
 * 3. Any other English voice, so the device still talks.
 */
export function voiceScore(v: VoiceLike): number {
  const lang = langOf(v);
  let n = lang === "en-in" || (/india/i.test(v.name) && lang.startsWith("en")) ? 100 : lang === "hi-in" ? 50 : lang === "en-gb" ? 20 : lang.startsWith("en") ? 10 : 0;
  if (n === 0) return 0;
  if (NICE.test(v.name)) n += 8;
  if (v.localService) n += 4; // works with no internet
  return n;
}

/** The best voice from a list. Indian first. */
export function bestVoice<T extends VoiceLike>(voices: readonly T[]): T | null {
  let best: T | null = null;
  for (const v of voices) if (voiceScore(v) > (best ? voiceScore(best) : 0)) best = v;
  return best;
}

/** True if the voice has an Indian accent. */
export const isIndian = (v: VoiceLike | null): boolean => !!v && voiceScore(v) >= 50;

function pickVoice(): void {
  voice = bestVoice(synth()?.getVoices() ?? []);
}

/** The voice the stories use on this device. Null if none. */
export function storyVoice(): SpeechSynthesisVoice | null {
  if (!voice) pickVoice();
  return voice;
}

// Some browsers load the voice list late. So we pick again when it changes.
const s = synth();
if (s) {
  pickVoice();
  s.addEventListener?.("voiceschanged", pickVoice);
}

/** True if this device can talk. */
export const canSpeak = (): boolean => synth() !== null;

/** Takes off marks like . , ! ? " so only the word is said. */
export function cleanWord(word: string): string {
  return word.replace(/[^\p{L}\p{N}'-]/gu, "").replace(/^['-]+|['-]+$/g, "");
}

/**
 * Says the word at 0.6 speed. Stops any word still being said first.
 * Returns false if it could not talk (no voice, or sound is off).
 */
export function speakWord(word: string, rate = WORD_RATE): boolean {
  const text = cleanWord(word);
  if (!text || !loadSettings().soundOn) return false;
  stopSpeaking();
  const clip = clipFor(text);
  if (clip && typeof Audio !== "undefined") {
    player = clipAudio(clip);
    // If the clip cannot play (not saved yet and no internet), the device voice says it.
    player.play().catch(() => deviceSay(text, rate));
    return true;
  }
  return deviceSay(text, rate);
}

/** Says the word with the device's own voice. */
function deviceSay(text: string, rate: number): boolean {
  const s = synth();
  if (!s) return false;
  if (!voice) pickVoice();
  s.cancel();
  const u = new SpeechSynthesisUtterance(text.toLowerCase());
  u.rate = rate * speed;
  // Best voice found: use it. None at all: ask for Indian English (en-IN) and let the device choose.
  u.lang = voice ? voice.lang : "en-IN";
  if (voice) u.voice = voice;
  s.speak(u);
  return true;
}

/** Stops talking. Call when the child leaves the story. */
export function stopSpeaking(): void {
  player?.pause();
  player = null;
  synth()?.cancel();
}
