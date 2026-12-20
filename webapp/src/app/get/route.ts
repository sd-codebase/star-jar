import { NextRequest, NextResponse } from "next/server";

/** One link for every phone: /get sends Android to Google Play and iPhone/iPad to the App Store. */
const PLAY = "https://play.google.com/store/apps/details?id=com.jsleet.starjar";
const APPLE = "https://apps.apple.com/app/id6827424436";

const NO_STORE = { "Cache-Control": "no-store", Vary: "User-Agent" };

export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (/android/i.test(ua)) return NextResponse.redirect(PLAY, { status: 307, headers: NO_STORE });
  if (/iphone|ipad|ipod/i.test(ua)) return NextResponse.redirect(APPLE, { status: 307, headers: NO_STORE });

  // Computer or unknown device: let the person pick.
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Get Star Jar: free on Android and iPhone</title>
<style>
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#fff;background:linear-gradient(135deg,#7b2ff7,#f107a3 55%,#ff9a00)}
main{text-align:center;padding:24px}
h1{font-size:2.2rem;margin:0 0 6px}p{margin:0 0 22px;font-size:1.1rem}
a{display:block;margin:10px auto;max-width:280px;padding:14px 20px;border-radius:999px;background:#fff;color:#2b1055;font-weight:700;text-decoration:none}
</style></head><body><main>
<h1>Star Jar</h1><p>Free on Android and iPhone</p>
<a href="${PLAY}">Get it on Google Play</a>
<a href="${APPLE}">Get it on the App Store</a>
</main></body></html>`;
  return new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8", ...NO_STORE } });
}
