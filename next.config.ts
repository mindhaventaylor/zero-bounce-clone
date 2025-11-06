import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // Disable image optimization for now
  },
  eslint: {
    ignoreDuringBuilds: false, // Keep ESLint warnings visible
  },
  experimental: {
    optimizePackageImports: ['recharts', 'framer-motion', 'lucide-react'],
  },
};

export default nextConfig;
