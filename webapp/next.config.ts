import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The learning games are a single-page app in public/learn (built from ./learn).
  async headers() {
    return [
      { source: "/learn/sw.js", headers: [{ key: "Service-Worker-Allowed", value: "/learn" }] },
      // The phone app's games are files on the device, so they call from another origin. No family data here.
      { source: "/api/stories/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
    ];
  },
  async rewrites() {
    return [
      { source: "/learn", destination: "/learn/index.html" },
      { source: "/learn/:path((?!assets/|audio/).*)", destination: "/learn/index.html" },
    ];
  },
};

export default nextConfig;
