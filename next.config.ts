import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // これを追加：静的書き出しモード
  basePath: '/my-site',
  assetPrefix: '/my-site',
  images: {
    unoptimized: true, // GitHub PagesではNext.jsの画像最適化が使えないため必須
  },
};

export default nextConfig;
