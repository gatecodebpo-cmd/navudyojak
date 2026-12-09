/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // YouTube video thumbnails
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }],
  },
};

export default nextConfig;
