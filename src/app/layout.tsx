// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google"; // モダンなフォントの読み込み

const inter = Inter({ subsets: ["latin"] });

// ブラウザのタブに表示されるタイトルや説明文の設定（SEO対策）
export const metadata: Metadata = {
  metadataBase: new URL('https://hideakiito77.github.io/my-site/'),
  title: "Hideaki ITO | Research Portfolio",
  description: "研究業績，経歴，現在の研究内容についてまとめた個人サイトです．",
  icons: {
    icon: "favicon.jpg"
  },
  keywords: ["伊東秀晃", "Hideaki ITO", "東京大学", "社会基盤学", "地震工学", "Deep Learning", "シミュレーション"],
  openGraph: {
    title: "伊東 秀晃 | Hideaki ITO",
    description: "AIと物理シミュレーションの融合による研究開発",
    url: "https://hideakiito77.github.io/my-site/",
    siteName: "Hideaki ITO Portfolio",
    images: [
      {
        url: "/profile.png", // SNSでシェアされた時の画像
        width: 800,
        height: 600,
      },
    ],
    locale: "ja_JP",
    type: "website",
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
    <html lang="ja" className="scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`}>

        {/* ナビゲーションバー（全ページ共通） */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--background)]/80 border-b border-[var(--border-subtle)]">
          <nav className="max-w-3xl mx-auto px-6 h-16 flex justify-between items-center">
            <div className="text-sm font-semibold tracking-tight">
              Hideaki Ito
            </div>
            <div className="hidden md:flex gap-8 text-sm text-[var(--muted)]">
              <a href="#about" className="hover:text-[var(--foreground)]">About</a>
              <a href="#experience" className="hover:text-[var(--foreground)]">Experience</a>
              <a href="#publications" className="hover:text-[var(--foreground)]">Publications</a>
              <a href="#presentations" className="hover:text-[var(--foreground)]">Presentations</a>
              <a href="#awards" className="hover:text-[var(--foreground)]">Awards</a>
            </div>
          </nav>
        </header>

        {/* ページごとのメインコンテンツ（page.tsx の中身が入る場所） */}
        <main className="flex-grow">
          {children}
        </main>

        {/* フッター（全ページ共通） */}
        <footer className="border-t border-[var(--border-subtle)]">
          <div className="max-w-3xl mx-auto py-10 px-6 text-center">
            <p className="text-xs text-[var(--muted)]">
              © {new Date().getFullYear()} Hideaki ITO
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}