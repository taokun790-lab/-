import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // GitHub Pages needs this if deploying to a subdirectory
  // basePath: "/shoulian-electric",
  trailingSlash: true,
};

export default nextConfig;
