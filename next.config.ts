import type { NextConfig } from "next";

/**
 * GitHub Pages project sites are served from `/<repo>/`, so the export needs a
 * base path. It is build-time configuration, never a hard-coded repository
 * name; an empty value produces a root-relative site (custom domain or user
 * page). `basePath` also prefixes Next.js assets, so `assetPrefix` stays unset.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
