import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Two root layouts (English and Somali), so the "page not found" page stands on its own.
  experimental: { globalNotFound: true },
};

export default nextConfig;