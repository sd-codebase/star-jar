import { cols } from "@/lib/server/db";
import { HttpError, publicRoute } from "@/lib/server/http";

/** One story clip. Answers byte ranges, which Safari and iOS need to play audio. */
export const GET = publicRoute<{ hash: string }>(async (req, { hash }) => {
  if (!/^[a-f0-9]{64}$/.test(hash)) throw new HttpError(404, "No such clip.", "not_found");
  const doc = await (await cols()).storyAudio.findOne({ _id: hash });
  if (!doc) throw new HttpError(404, "No such clip.", "not_found");

  const all = new Uint8Array(doc.data.buffer);
  const headers: Record<string, string> = {
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (!range || (!range[1] && !range[2])) return new Response(all, { headers });

  const start = range[1] ? Number(range[1]) : Math.max(0, all.length - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), all.length - 1) : all.length - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${all.length}` } });
  headers["Content-Range"] = `bytes ${start}-${end}/${all.length}`;
  return new Response(all.slice(start, end + 1), { status: 206, headers });
});
