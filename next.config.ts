import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  // Disable trailing slashes to prevent routing issues
  trailingSlash: false,
  // Disable image optimization for static export (required for client-rendered images)
  images: {
    unoptimized: process.env.STATIC_EXPORT === 'true',
  },
};

export default nextConfig;
