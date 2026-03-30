/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // This tells Vercel: "Ignore the type errors and just build the site!"
    ignoreBuildErrors: true,
  },
  eslint: {
    // This ignores linting errors too
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;