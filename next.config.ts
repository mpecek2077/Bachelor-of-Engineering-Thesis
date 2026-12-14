import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@google/model-viewer"],
  experimental: {
    serverActions: {
      bodySizeLimit: "45mb",
    },
    // Wyłączenie cache FS Turbopack w trybie dev (obejście błędu HMR w Next.js 16.4).
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
