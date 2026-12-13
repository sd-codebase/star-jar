import { FACES, DEFAULT_FACE } from "./faces";
import { keepStarJarChildren, putChild, setCurrentChildId } from "./offline-store";

/**
 * Star Jar opens the games for one child. It leaves { id, name, avatar } in sessionStorage
 * under "starjar.learn" (web app: the kid page; phone app: before the page loads).
 */
const KEY = "starjar.learn";
/** The phone app also leaves the ids of all the family's children, when it knows them. */
const FAMILY_KEY = "starjar.family";

type Handoff = { id: string; name: string; avatar?: string };

function handoff(): Handoff | null {
  try {
    const x = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Handoff | null;
    return x && typeof x.id === "string" && typeof x.name === "string" ? x : null;
  } catch {
    return null;
  }
}

export const fromStarJar = (): boolean => handoff() !== null;

const phoneApp = () => (window as { ReactNativeWebView?: { postMessage: (m: string) => void } }).ReactNativeWebView;

/** True when there is a Star Jar screen to go back to. The phone app always has one, child or not. */
export const canLeaveForStarJar = (): boolean => fromStarJar() || phoneApp() !== undefined;

/** Makes the Star Jar child the one who is playing. */
export function joinFromStarJar(): void {
  try {
    const family = JSON.parse(sessionStorage.getItem(FAMILY_KEY) ?? "null") as unknown;
    if (Array.isArray(family)) keepStarJarChildren(family.filter((x) => typeof x === "string"));
  } catch {
    // A broken note changes nothing.
  }
  const h = handoff();
  if (!h) return;
  const id = `sj-${h.id}`;
  putChild({ id, name: h.name, face: FACES.find((f) => f.emoji === h.avatar)?.id ?? DEFAULT_FACE });
  setCurrentChildId(id);
}

export function leaveForStarJar(): void {
  const h = handoff();
  const app = phoneApp();
  if (app) return app.postMessage("exit");
  window.location.assign(h ? `/kid/${encodeURIComponent(h.id)}` : "/");
}
