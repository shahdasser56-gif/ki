import type { NextConfig } from "next";

const nextConfig: NextConfig = process.env.NEXT_PUBLIC_STATIC_DEMO === "true"
  ? {
      output: "export",
      basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
