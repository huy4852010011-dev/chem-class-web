import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/chem-class-web",
        assetPrefix: "/chem-class-web/",
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
