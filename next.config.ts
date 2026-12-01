import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // jen pro vývoj: prohlížeč v Claude/VS Code otevírá web přes 127.0.0.1 místo localhost
  // a bez tohoto Next.js blokuje automatické obnovování stránky (HMR)
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
