/** @type {import('next').NextConfig} */
// Site statique (export) : publiable tel quel sur GitHub Pages.
// NEXT_PUBLIC_BASE_PATH vaut "/nom-du-depot" pour un site de projet (voir .github/workflows/deploy.yml).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
