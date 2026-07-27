/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/gui", destination: "/gui.html" },
      { source: "/cv", destination: "/cv.html" },
    ];
  },
};

export default nextConfig;
