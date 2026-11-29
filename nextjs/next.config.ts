import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a self-contained server in .next/standalone. Riven runs it with `node server.js`.
  output: "standalone",
};

export default nextConfig;
