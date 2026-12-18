/**
 * Removes the old daily history (the "entries" collection) from the server.
 * Totals, children and settings are kept: they live in "kids" and "families".
 *
 * RUN ONLY AFTER both 1.3.0 apps are live, and only with the owner's go.
 *
 *   MONGODB_URI=... node scripts/cleanup-old-logs.mjs report
 *       counts only, changes nothing
 *   MONGODB_URI=... node scripts/cleanup-old-logs.mjs backup /Volumes/DevStorage/tmp/entries-backup.jsonl
 *       writes every entry to a file (outside the repo), nothing is deleted
 *   MONGODB_URI=... node scripts/cleanup-old-logs.mjs delete /Volumes/DevStorage/tmp/entries-backup.jsonl
 *       deletes all entries, but only if the backup file has exactly as many lines as the collection
 *
 * The backup file holds children's activity history: keep it private, never commit it.
 */
import { MongoClient } from "mongodb";
import fs from "node:fs";

const [mode, file] = process.argv.slice(2);
const uri = process.env.MONGODB_URI;
if (!uri || !["report", "backup", "delete"].includes(mode) || (mode !== "report" && !file)) {
  console.error("Usage: report | backup <file> | delete <backup-file>  (set MONGODB_URI)");
  process.exit(1);
}
if (file && file.startsWith(process.cwd())) {
  console.error("Keep the backup file outside the repo.");
  process.exit(1);
}
const client = await new MongoClient(uri).connect();
try {
  const entries = client.db(process.env.MONGODB_DB || "starjar").collection("entries");
  const total = await entries.countDocuments();
  console.log(`entries in database: ${total}`);
  if (mode === "backup") {
    const out = fs.createWriteStream(file, { flags: "wx", mode: 0o600 });
    let n = 0;
    for await (const d of entries.find()) {
      out.write(JSON.stringify(d) + "\n");
      n++;
    }
    await new Promise((r) => out.end(r));
    console.log(`backed up ${n} entries to ${file}`);
  }
  if (mode === "delete") {
    const lines = fs.readFileSync(file, "utf8").split("\n").filter(Boolean).length;
    if (lines < total) {
      console.error(`Backup has ${lines} lines but the database has ${total}. Nothing deleted. Back up again first.`);
      process.exit(1);
    }
    const res = await entries.deleteMany({});
    console.log(`deleted ${res.deletedCount} entries`);
  }
} finally {
  await client.close();
}
