/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Allow production builds even if TypeScript reports type errors
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

module.exports = nextConfig;
