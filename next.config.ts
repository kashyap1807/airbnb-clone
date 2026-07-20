import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the parent (home) directory otherwise wins the
  // workspace-root inference and drags the build context up with it.
  turbopack: {
    root: __dirname,
  },
  // Hide the on-screen Next.js dev badge; the reference has no such mark.
  devIndicators: false,
};

export default nextConfig;
