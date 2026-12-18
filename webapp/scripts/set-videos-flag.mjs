/**
 * Turns the Videos feature on (or off) for the family of the one user who signed up in the last hour.
 * The phone number is never used, so no number is stored in this public repo or its logs.
 *
 *   node scripts/set-videos-flag.mjs on|off        refuses if zero or several users signed up in the last hour
 */
import { MongoClient } from "mongodb";

const on = process.argv[2] !== "off";
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI.");
  process.exit(1);
}
const client = await new MongoClient(uri).connect();
try {
  const db = client.db(process.env.MONGODB_DB || "starjar");
  const since = new Date(Date.now() - 60 * 60 * 1000);
  const fresh = await db.collection("users").find({ createdAt: { $gte: since }, familyId: { $ne: null } }).toArray();
  if (fresh.length !== 1) {
    console.error(`Expected exactly one user created in the last hour with a family, found ${fresh.length}. Nothing changed.`);
    process.exit(1);
  }
  const res = await db.collection("families").updateOne({ _id: fresh[0].familyId }, { $set: { "features.videos": on } });
  console.log(`videos ${on ? "on" : "off"}: matched ${res.matchedCount}, modified ${res.modifiedCount}`);
} finally {
  await client.close();
}
