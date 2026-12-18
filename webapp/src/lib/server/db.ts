import "server-only";
import { MongoClient, type Binary, type Db } from "mongodb";
import type { Activity, Entry, Features, Kid, Milestone, Settings, Video } from "../types";
import { env } from "./env";

export interface UserDoc {
  _id: string;
  phone: string; // 10-digit Indian mobile, no country code
  name: string;
  familyId: string | null;
  createdAt: Date;
}

/** One pending login code per phone. Purged by TTL an hour after the last send. */
export interface OtpDoc {
  _id: string; // phone
  hash: string;
  expiresAt: Date;
  attempts: number;
  sends: Date[];
  purgeAt: Date;
}

export interface SessionDoc {
  _id: string; // sha256 of the token — the raw token is never stored
  userId: string;
  createdAt: Date;
  lastSeenAt: Date;
  expiresAt: Date;
  client: "web" | "mobile";
  userAgent: string;
}

export interface FamilyDoc {
  _id: string;
  name: string;
  activities: Activity[];
  milestones: Milestone[];
  videos?: Video[];
  features?: Features;
  settings: Settings;
  /** When the phone last changed the family's own settings (ms); the newest side wins on sync. */
  settingsAt?: number;
  /** Ids of children deleted on some phone, so another phone that still has them cannot bring them back. */
  deletedKids?: string[];
  defaultsRev: number;
  createdBy: string;
  createdAt: Date;
}

export interface InviteDoc {
  _id: string;
  familyId: string;
  phone: string;
  invitedBy: string;
  createdAt: Date;
  expiresAt: Date;
}

/** `id` is unique per family, so the same backup can be imported into two families. */
/** One story, ready to show. Written by scripts/publish-stories.mjs. */
export interface StoryDoc {
  _id: string;
  order: number;
  story: Record<string, unknown>;
  /** The same story as the phone app shows it, its pictures cut into images (scripts/story-pack.mjs). */
  native?: Record<string, unknown>;
}

/** One row ("library"): the styles, extra pictures and word clips that all stories share. */
export interface StoryMetaDoc {
  _id: string;
  css: string;
  pics: Record<string, string>;
  words: Record<string, string>;
  /** For the phone app: the picture moves, and its tapped-word clips. */
  motions?: Record<string, unknown>;
  nativeWords?: Record<string, string>;
}

/** One picture part for the phone app. `_id` is the hash of its bytes. */
export interface StoryImageDoc {
  _id: string;
  data: Binary;
}

/** One sound clip. `_id` is the hash of its bytes. */
export interface StoryAudioDoc {
  _id: string;
  data: Binary;
}

/**
 * One game: the age groups that see it in "My Games" ("3-5", "6-7", "8-9", "10+"). Edit it in the database
 * and the app follows, with no release. A game with no row uses the list packed in the app.
 */
export interface GameAgesDoc {
  _id: string; // the game's id, as in mobile/src/learn/generated/games.json
  ages: string[];
}

export type KidDoc = Kid & { _id?: unknown; familyId: string; lastTapAt?: number | null };
export type EntryDoc = Entry & { _id?: unknown; familyId: string; byUserId: string | null };

const g = globalThis as unknown as { _mongo?: Promise<MongoClient>; _indexes?: Promise<unknown> };

async function database(): Promise<Db> {
  g._mongo ??= new MongoClient(env.mongoUri, { appName: "star-jar" }).connect();
  const client = await g._mongo.catch((e) => {
    g._mongo = undefined;
    throw e;
  });
  return client.db(env.mongoDb);
}

export async function cols() {
  const db = await database();
  const c = {
    users: db.collection<UserDoc>("users"),
    otps: db.collection<OtpDoc>("otps"),
    sessions: db.collection<SessionDoc>("sessions"),
    families: db.collection<FamilyDoc>("families"),
    invites: db.collection<InviteDoc>("invites"),
    kids: db.collection<KidDoc>("kids"),
    entries: db.collection<EntryDoc>("entries"),
    stories: db.collection<StoryDoc>("stories"),
    storyMeta: db.collection<StoryMetaDoc>("story_meta"),
    storyAudio: db.collection<StoryAudioDoc>("story_audio"),
    storyImages: db.collection<StoryImageDoc>("story_images"),
    games: db.collection<GameAgesDoc>("games"),
  };
  g._indexes ??= Promise.all([
    c.users.createIndex({ phone: 1 }, { unique: true }),
    c.users.createIndex({ familyId: 1 }),
    c.otps.createIndex({ purgeAt: 1 }, { expireAfterSeconds: 0 }),
    c.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    c.sessions.createIndex({ userId: 1 }),
    c.invites.createIndex({ phone: 1 }),
    c.invites.createIndex({ familyId: 1 }),
    c.invites.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    c.kids.createIndex({ familyId: 1, id: 1 }, { unique: true }),
    c.entries.createIndex({ familyId: 1, id: 1 }, { unique: true }),
    c.entries.createIndex({ familyId: 1, kidId: 1, at: 1 }),
  ]).catch((e) => {
    g._indexes = undefined;
    throw e;
  });
  await g._indexes;
  return c;
}

export type Cols = Awaited<ReturnType<typeof cols>>;
