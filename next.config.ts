import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  compiler: {
    styledComponents: true,
    removeConsole: process.env.NODE_ENV === "production",
    reactRemoveProperties: true,
  },
};

export default nextConfig;
