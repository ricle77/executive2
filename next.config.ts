import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents: true,
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  reactCompiler: true,
  headers: async () => [{ source: "/:path", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }],
};

export default nextConfig;
