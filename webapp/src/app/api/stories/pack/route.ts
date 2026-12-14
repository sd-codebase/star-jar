import { NextResponse } from "next/server";
import { cols } from "@/lib/server/db";
import { publicRoute } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** The stories for the phone app ("Get more stories"). Public: it holds no family data. */
export const GET = publicRoute(async () => {
  const c = await cols();
  const [rows, meta] = await Promise.all([c.stories.find().sort({ order: 1 }).toArray(), c.storyMeta.findOne({ _id: "library" })]);
  return NextResponse.json(
    { stories: rows.flatMap((r) => r.native ?? []), words: meta?.nativeWords ?? {}, motions: meta?.motions ?? {}, pics: meta?.pics ?? {} },
    { headers: { "Cache-Control": "no-cache" } },
  );
});
