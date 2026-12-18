import { create } from "zustand";
import type { FamilySnapshot } from "@shared/api-types";
import { applySync, syncMeta, syncSummary, type SyncResponse } from "./demo";
import { api, RequestError } from "./api";
import { useStore } from "./store";

/** When the big picture was last saved online, and what is happening now. */
export const useSync = create<{ busy: boolean; at: number; error: string }>(() => ({ busy: false, at: syncMeta().syncedAt, error: "" }));

let running: Promise<boolean> | null = null;
let lastTry = 0;
const MIN_GAP_MS = 5 * 60_000;

/**
 * Saves the children's totals and milestones and the family settings online, and takes back what the server has
 * (stars from another phone, a reinstall). The daily log never leaves the phone.
 * `quiet` runs (on opening the app) skip when tried lately and say nothing when offline; the button always runs.
 */
export function syncNow(quiet = false, opts: { first?: boolean; reset?: boolean; pin?: string | null; throwErrors?: boolean } = {}): Promise<boolean> {
  if (!useStore.getState().signedIn) return Promise.resolve(false);
  if (running) return running;
  if (quiet && Date.now() - lastTry < MIN_GAP_MS && !opts.first) return Promise.resolve(false);
  lastTry = Date.now();
  useSync.setState({ busy: true, error: "" });
  running = (async () => {
    try {
      const wasEmpty = !syncMeta().hasKids;
      const res = await api<SyncResponse>("/family/sync", { body: { ...syncSummary(), reset: opts.reset || undefined }, pin: opts.pin });
      const snap: FamilySnapshot = applySync(res, !!opts.first && wasEmpty);
      useStore.setState({ data: { ...useStore.getState().data!, ...snap, me: useStore.getState().data!.me, members: useStore.getState().data!.members, invites: [] } });
      useSync.setState({ at: syncMeta().syncedAt });
      return true;
    } catch (e) {
      const offline = e instanceof RequestError && e.code === "offline";
      if (!(quiet && offline)) useSync.setState({ error: (e as Error).message });
      if (opts.throwErrors) throw e;
      return false;
    } finally {
      useSync.setState({ busy: false });
      running = null;
    }
  })();
  return running;
}
