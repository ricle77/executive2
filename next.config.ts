import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  compiler: { removeConsole: process.env.NODE_ENV === "production" },
  // headers() {
  //   return [
  //     {
  //       source: "/:path",
  //       headers: [{ key: "Access-Control-Allow-Headers", value: "Authorization" }],
  //     },
  //   ];
  // },
  reactCompiler: true,
};

export default nextConfig;
