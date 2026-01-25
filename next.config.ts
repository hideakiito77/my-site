import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // これを追加：静的書き出しモード
  images: {
    unoptimized: true, // GitHub PagesではNext.jsの画像最適化が使えないため必須
  },
  basePath: '/my-site',
  assetPrefix: '/my-site'
  // リポジトリ名が「hideakiito77.github.io」であれば、basePathは不要です。
  // もし「my-site」のような別名リポジトリなら basePath: '/my-site' が必要になります。
};

export default nextConfig;
