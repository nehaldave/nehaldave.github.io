import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages (nehaldave.github.io).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"]
  }
};

export default nextConfig;
