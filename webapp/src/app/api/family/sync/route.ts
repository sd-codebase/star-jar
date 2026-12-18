import { DEFAULTS_REV, normalizeActivities, upgradeActivities } from "@/lib/defaults";
import { totalStars } from "@/lib/rules";
import type { Kid } from "@/lib/types";
import { cols, type KidDoc } from "@/lib/server/db";
import { familyOf, requireParent, videosOn } from "@/lib/server/family";
import { authedRoute, body } from "@/lib/server/http";
import { syncBody } from "@/lib/server/schemas";

const union = (a: Record<string, number>, b: Record<string, number>) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = out[k] ? Math.min(out[k], v) : v;
  return out;
};

/**
 * Keeps the big picture of a family online: each child's total stars and milestones, and the family settings.
 * The daily log never comes here. Merge: the larger total wins, milestones and gifts are added together, a child is
 * removed only when the phone says so, and settings follow whichever side changed last. `reset` makes the phone's
 * numbers replace the server's (parent PIN needed).
 */
export const POST = authedRoute(async (req, { user }) => {
  const b = await body(req, syncBody);
  const deleted = b.deleted ?? [];
  const reset = b.reset ?? false;
  const settingsIn = b.settingsAt ?? 0;
  const fam = await familyOf(user);
  if (reset) requireParent(req, fam);
  const c = await cols();

  const [kids, entries] = await Promise.all([c.kids.find({ familyId: fam._id }).toArray(), c.entries.find({ familyId: fam._id }, { projection: { kidId: 1, at: 1, points: 1 } }).toArray()]);
  const byId = new Map<string, KidDoc>(kids.map((k) => [k.id, k]));
  const logTotal = (kidId: string) => totalStars(entries.filter((e) => e.kidId === kidId) as never);

  // A reset phone is the truth, so only its own deletions count; otherwise every deletion any phone made stays deleted.
  const tomb = new Set(reset ? deleted : [...(fam.deletedKids ?? []), ...deleted]);
  if (deleted.length) await c.families.updateOne({ _id: fam._id }, { $addToSet: { deletedKids: { $each: deleted } } });
  if (reset) await c.families.updateOne({ _id: fam._id }, { $pull: { deletedKids: { $in: b.kids.map((k) => k.id).filter((id) => !deleted.includes(id)) } } });
  if (tomb.size) {
    await c.kids.deleteMany({ familyId: fam._id, id: { $in: [...tomb] } });
    await c.entries.deleteMany({ familyId: fam._id, kidId: { $in: [...tomb] } });
    for (const id of tomb) byId.delete(id);
  }
  if (reset) {
    const keep = new Set(b.kids.map((k) => k.id));
    const gone = [...byId.keys()].filter((id) => !keep.has(id));
    if (gone.length) {
      await c.kids.deleteMany({ familyId: fam._id, id: { $in: gone } });
      await c.entries.deleteMany({ familyId: fam._id, kidId: { $in: gone } });
      for (const id of gone) byId.delete(id);
    }
  }

  for (const k of b.kids) {
    if (tomb.has(k.id)) continue;
    const cur = byId.get(k.id);
    let doc: KidDoc;
    if (!cur) doc = { ...k, familyId: fam._id, lastTapAt: null };
    else if (reset) doc = { ...cur, ...k, familyId: fam._id };
    else {
      const newer = k.updatedAt >= (cur.updatedAt ?? 0);
      const profile = newer ? k : cur;
      doc = {
        ...cur,
        name: profile.name,
        avatar: profile.avatar,
        color: profile.color,
        birthdate: profile.birthdate,
        updatedAt: Math.max(k.updatedAt, cur.updatedAt ?? 0),
        totalStars: Math.max(k.totalStars, cur.totalStars ?? 0, logTotal(k.id)),
        unlocked: union(cur.unlocked ?? {}, k.unlocked),
        giftsGiven: union(cur.giftsGiven ?? {}, k.giftsGiven),
      };
    }
    byId.set(k.id, doc);
    const { _id, ...rest } = doc;
    void _id;
    await c.kids.replaceOne({ familyId: fam._id, id: k.id }, rest, { upsert: true });
  }
  // Children made by older apps have no total yet: keep one, so the daily log can be dropped later.
  for (const doc of byId.values()) {
    if (doc.totalStars === undefined) {
      doc.totalStars = logTotal(doc.id);
      await c.kids.updateOne({ familyId: fam._id, id: doc.id }, { $set: { totalStars: doc.totalStars } });
    }
  }

  // Family settings: the newest side wins.
  let settings = fam.settings;
  let { name, activities, milestones } = fam;
  let settingsAt = fam.settingsAt ?? 0;
  if (reset || settingsIn > settingsAt) {
    settings = { ...fam.settings, ...b.settings, parentPin: b.parentPin === undefined ? fam.settings.parentPin : b.parentPin };
    if (b.name) name = b.name;
    if (b.activities) activities = normalizeActivities(upgradeActivities(b.activities, DEFAULTS_REV));
    if (b.milestones) milestones = b.milestones;
    settingsAt = settingsIn;
    await c.families.updateOne({ _id: fam._id }, { $set: { settings, name, activities, milestones, settingsAt, ...(b.videos && videosOn(fam) ? { videos: b.videos } : {}) } });
  }

  const out: Kid[] = [...byId.values()].sort((x, y) => x.createdAt - y.createdAt).map(({ _id, familyId, lastTapAt, ...k }) => (void _id, void familyId, void lastTapAt, k));
  const { parentPin, ...publicSettings } = settings;
  return {
    name,
    kids: out,
    deletedKids: [...tomb],
    settings: publicSettings,
    // The PIN comes back only to a phone that has none, so a reinstall can carry on.
    parentPin: b.parentPin ? undefined : (parentPin ?? undefined),
    activities,
    milestones,
    settingsAt,
    features: { videos: videosOn(fam) },
    videos: videosOn(fam) ? (b.videos && settingsAt === settingsIn ? b.videos : (fam.videos ?? [])) : [],
  };
});
