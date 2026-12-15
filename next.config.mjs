/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["picsum.photos"], // ✅ allow external images
  },
  async redirects() {
    return [
      {
        source: "/events",
        destination: "/programs",
        permanent: true,
      },
    ];
  },
};


export default nextConfig;
