import type { NextConfig } from "next";
const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ibb.co.com" }] },
  async rewrites() {
    return [
      { source: "/api/auth/:path*", destination: `${api}/api/auth/:path*` },
      { source: "/api/animals", destination: `${api}/animals` },
      { source: "/api/animals/:id", destination: `${api}/animals/:id` },
    ];
  },
};
export default config;
