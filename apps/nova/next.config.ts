import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    YT_AGENT_API: process.env.YT_AGENT_API ?? "http://187.127.70.15:8001",
  },
  // Remotion-Render-Deps NICHT von Next bündeln — sie laden native Binaries zur Laufzeit (Node).
  serverExternalPackages: ["@remotion/bundler", "@remotion/renderer", "esbuild"],
};

export default nextConfig;
