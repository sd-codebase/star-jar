import { NextResponse } from "next/server";
import { cols } from "@/lib/server/db";
import { publicRoute } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** The story library. Public: it holds no family data. */
export const GET = publicRoute(async () => {
  const c = await cols();
  const [rows, meta] = await Promise.all([c.stories.find().sort({ order: 1 }).toArray(), c.storyMeta.findOne({ _id: "library" })]);
  return NextResponse.json(
    { stories: rows.map((r) => r.story), css: meta?.css ?? "", pics: meta?.pics ?? {}, words: meta?.words ?? {} },
    { headers: { "Cache-Control": "no-cache" } },
  );
});
