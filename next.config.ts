import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL("https://images.unsplash.com/**"),
      new URL("https://picsum.photos/**"),
      new URL("https://cdn.dummyjson.com/**"),
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
