import { cols } from "@/lib/server/db";
import { HttpError, publicRoute } from "@/lib/server/http";

/** One part of a story picture, for the phone app. */
export const GET = publicRoute<{ hash: string }>(async (_req, { hash }) => {
  if (!/^[a-f0-9]{64}$/.test(hash)) throw new HttpError(404, "No such picture.", "not_found");
  const doc = await (await cols()).storyImages.findOne({ _id: hash });
  if (!doc) throw new HttpError(404, "No such picture.", "not_found");
  return new Response(new Uint8Array(doc.data.buffer), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" } });
});
