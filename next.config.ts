import type { NextConfig } from "next";

// Vercel: leave DEPLOY_TARGET unset and nothing special happens.
// GitHub Pages: build with DEPLOY_TARGET=gh-pages REPO_NAME=<your-repo-name>
const isGhPages = process.env.DEPLOY_TARGET === "gh-pages";
const repoName = process.env.REPO_NAME ?? "course-load-planner";

const nextConfig: NextConfig = isGhPages
  ? {
      output: "export", // writes the static site to the "out" folder
      basePath: `/${repoName}`, // site lives at username.github.io/<repo>/
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
