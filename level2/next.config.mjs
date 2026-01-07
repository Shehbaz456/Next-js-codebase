/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: 'mastdp.com',
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
