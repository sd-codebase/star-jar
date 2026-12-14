import { createAudioPlayer, type AudioPlayer } from "expo-audio";
import { useReading } from "./store";

// The web games' beeps, made by scripts/build-learn-art.mjs.
const SOURCES = {
  good: require("../../assets/learn/sfx/good.wav"),
  oops: require("../../assets/learn/sfx/oops.wav"),
  pop: require("../../assets/learn/sfx/pop.wav"),
  win: require("../../assets/learn/sfx/win.wav"),
};
const players: Partial<Record<keyof typeof SOURCES, AudioPlayer>> = {};

export const soundOn = () => useReading.getState().sound;

function play(name: keyof typeof SOURCES) {
  if (!soundOn()) return;
  try {
    const p = (players[name] ??= createAudioPlayer(SOURCES[name]));
    void p.seekTo(0).catch(() => {}).then(() => p.play());
  } catch {
    // No audio: stay silent.
  }
}

export const sounds = { good: () => play("good"), oops: () => play("oops"), pop: () => play("pop"), win: () => play("win") };
