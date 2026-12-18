import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { PARENT_PIN_HEADER, type ApiError } from "@shared/api-types";
import { DEMO_TOKEN, demoApi } from "./demo";

export const API_URL: string = (Constants.expoConfig?.extra?.apiUrl as string) ?? "https://star-jar-lovat.vercel.app";

const TOKEN_KEY = "starjar.session";
const REQUEST_TIMEOUT_MS = 20_000;
let token: string | null | undefined;

export async function getToken() {
  if (token === undefined) token = await SecureStore.getItemAsync(TOKEN_KEY).catch(() => null);
  return token;
}

export async function setToken(t: string | null) {
  token = t;
  if (t) await SecureStore.setItemAsync(TOKEN_KEY, t);
  else await SecureStore.deleteItemAsync(TOKEN_KEY).catch(() => {});
}

export class RequestError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

let onUnauthenticated: () => void = () => {};
export const setUnauthenticatedHandler = (fn: () => void) => void (onUnauthenticated = fn);

/** JSON call to the Next.js API. Each authenticated call also keeps the 30-day session alive. */
export async function api<T>(path: string, opts: { method?: string; body?: unknown; pin?: string | null; token?: string } = {}): Promise<T> {
  const t = opts.token ?? (await getToken());
  // The on-phone family answers everything except sign-in, which is how it moves online.
  const local = t === DEMO_TOKEN;
  if (local && !path.startsWith("/auth/")) return demoApi<T>(path, opts);
  const headers: Record<string, string> = { "x-client": "mobile", Accept: "application/json" };
  if (t && !local) headers.Authorization = `Bearer ${t}`;
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  if (opts.pin) headers[PARENT_PIN_HEADER] = opts.pin;

  // A network that's connected but not passing traffic never errors on its own, so give up after a while.
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), REQUEST_TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method: opts.method ?? (opts.body === undefined ? "GET" : "POST"),
      headers,
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
      signal: abort.signal,
    });
  } catch {
    throw new RequestError(0, "offline", "You're offline. Connect to the internet and try again.");
  } finally {
    clearTimeout(timer);
  }

  const json = (await res.json().catch(() => null)) as (T & Partial<ApiError>) | null;
  if (!res.ok) {
    if (res.status === 401 && !opts.token && !local) {
      await setToken(null);
      onUnauthenticated();
    }
    throw new RequestError(res.status, json?.error?.code ?? "error", json?.error?.message ?? "Something went wrong.");
  }
  return json as T;
}
