import { NextResponse } from "next/server";
import { cols } from "@/lib/server/db";
import { publicRoute } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** Which age groups see which game in the phone app. Public: it holds no family data. */
export const GET = publicRoute(async () => {
  const c = await cols();
  const rows = await c.games.find().toArray();
  return NextResponse.json({ games: Object.fromEntries(rows.map((r) => [r._id, r.ages])) }, { headers: { "Cache-Control": "no-cache" } });
});
