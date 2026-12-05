import type { NextConfig } from "next";

// O app fica na raiz de https://xpomodoro.marciowendell.com.br (ver .github/workflows/docker.yml).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // A Navbar do @mw/ui usa <a> simples, que não recebe o basePath sozinho como o next/link.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
