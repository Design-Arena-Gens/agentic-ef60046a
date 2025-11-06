/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["https://agentic-ef60046a.vercel.app", "http://localhost:3000"]
    }
  },
  reactStrictMode: true
};

export default nextConfig;
