// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });

// ブラウザのタブに表示されるタイトルや説明文の設定（SEO対策）
export const metadata: Metadata = {
  metadataBase: new URL('https://hideakiito77.github.io/my-site/'),
  title: "Hideaki ITO | Research Portfolio",
  description: "研究業績，経歴，現在の研究内容についてまとめた個人サイトです．",
  icons: {
    icon: [
      { url: "favicon.svg", type: "image/svg+xml" },
      { url: "favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "apple-touch-icon.png",
  },
  keywords: ["伊東秀晃", "Hideaki ITO", "東京大学", "社会基盤学", "地震工学", "Deep Learning", "シミュレーション"],
  openGraph: {
    title: "伊東 秀晃 | Hideaki ITO",
    description: "AIと物理シミュレーションの融合による研究開発",
    url: "https://hideakiito77.github.io/my-site/",
    siteName: "Hideaki ITO Portfolio",
    images: [
      {
        // basePath-relative: must NOT start with "/", or metadataBase
        // resolution drops the "/my-site" prefix and 404s.
        url: "profile.png",
        width: 1536,
        height: 1024,
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "伊東 秀晃 | Hideaki ITO",
    description: "AIと物理シミュレーションの融合による研究開発",
    images: ["profile.png"],
  },
  verification: {
    google: "QzrK3NiLGek1yAiu5mZ4XPnrN9U9EdK4r4I-YP0gbh8"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`scroll-smooth ${inter.variable} ${sourceSerif.variable}`}>
      <body className="font-serif antialiased min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}