import type { NextConfig } from "next";

const basePath =
  process.env.PAGES_EXPORT === "1" ? "/architecture-website-starter" : "";

const config: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(basePath && {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,
  }),
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
