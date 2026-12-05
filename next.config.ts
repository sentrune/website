import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Allow the dev server to serve HMR/dev assets to the Windows host when it
  // reaches WSL through the private 10.x address or an mDNS *.local hostname.
  // localhost is allowed by Next.js automatically.
  allowedDevOrigins: ["10.*.*.*", "*.local"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
