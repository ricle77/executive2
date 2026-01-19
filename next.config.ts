import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents: true,
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  reactCompiler: true,
  headers: async () => [
    {
      source: "/:path",
      headers: [
        { key: "Access-Control-Allow-Origin", value: "https://api.logipax.fr" },
        { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT" },
        { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization" },
      ],
    },
  ],
};

export default nextConfig;
