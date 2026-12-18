/**
 * Gives every game a row in the "games" collection, to edit in the database (Atlas): the field `ages` is
 * a list of "3-5", "6-7", "8-9", "10+". The phone app follows it with no release.
 *
 *   npm run seed-game-ages            adds the rows that are missing; never changes a row that exists
 *   npm run seed-game-ages -- --dry-run
 *
 * The starting lists are mobile/src/learn/game-ages.json. The database is MONGODB_URI (and MONGODB_DB).
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient } from "mongodb";

const here = path.dirname(fileURLToPath(import.meta.url));
const defaults = JSON.parse(readFileSync(path.join(here, "../../mobile/src/learn/game-ages.json"), "utf8"));
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI (or put it in .env.local).");
  process.exit(1);
}
const dryRun = process.argv.includes("--dry-run");
const client = await new MongoClient(uri).connect();
try {
  const db = client.db(process.env.MONGODB_DB || "starjar");
  console.log(`${dryRun ? "Would write to" : "Writing to"} database "${db.databaseName}"`);
  const games = db.collection("games");
  const have = new Set((await games.find({}, { projection: { _id: 1 } }).toArray()).map((r) => r._id));
  const fresh = Object.entries(defaults).filter(([id]) => !have.has(id));
  if (!dryRun && fresh.length) await games.insertMany(fresh.map(([id, ages]) => ({ _id: id, ages })));
  console.log(`${fresh.length} games added, ${have.size} already there (left as they are).`);
} finally {
  await client.close();
}
