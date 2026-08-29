import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Drop the 3840px tier — full-bleed hero images never need to serve
    // wider than a 2048px viewport, and it was dragging down LCP.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
  },
};

export default nextConfig;
