import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the review preview isolated from any existing .next dev-server lock.
  distDir: process.env.PORTFOLIO_PREVIEW === "1" ? ".next-preview" : ".next",
};

export default nextConfig;
