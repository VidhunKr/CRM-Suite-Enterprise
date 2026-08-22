import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Suppress Next.js devtools 404 errors in console
  devIndicators: false,
};

export default nextConfig;
