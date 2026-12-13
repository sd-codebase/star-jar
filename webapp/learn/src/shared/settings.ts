import { useSyncExternalStore } from "react";

// Small per-device settings. Kept in localStorage. Safe if storage is blocked.

export type Settings = { soundOn: boolean };
const KEY = "kg_settings";
const DEFAULTS: Settings = { soundOn: true };

let current: Settings = read();
const listeners = new Set<() => void>();

function read(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    // Old saved settings may also have voiceOn and voiceName. We ignore them.
    return raw ? { soundOn: JSON.parse(raw).soundOn ?? DEFAULTS.soundOn } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function loadSettings(): Settings {
  return current;
}

export function saveSettings(s: Settings): void {
  current = s;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage blocked. Settings last for this visit only. */
  }
  listeners.forEach((l) => l());
}

export function updateSettings(patch: Partial<Settings>): void {
  saveSettings({ ...current, ...patch });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/** Settings that re-render the component when they change. */
export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, loadSettings, loadSettings);
}
