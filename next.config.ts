import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  reactCompiler: true,
};

export default nextConfig;
