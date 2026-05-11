/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    qualities: [75, 90, 100],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
