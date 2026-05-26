/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "novamedco.com" },
      { protocol: "https", hostname: "synergyhealth.org" },
    ],
  },
};

export default nextConfig;
