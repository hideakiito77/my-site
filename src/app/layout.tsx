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
    icon: "/favicon.jpg"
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
      <body className={`${inter.className} bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased min-h-screen flex flex-col`}>
        
        {/* ナビゲーションバー（全ページ共通） */}
        <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/50">
          <nav className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-xl font-bold tracking-tighter text-blue-600">
              H. Ito
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
              <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
              <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
              <a href="#publications" className="hover:text-blue-600 transition-colors">Publications</a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </nav>
        </header>

        {/* ページごとのメインコンテンツ（page.tsx の中身が入る場所） */}
        <main className="flex-grow bg-grid bg-fixed">
          {children}
        </main>

        {/* フッター（全ページ共通） */}
        <footer className="border-t border-slate-200 bg-slate-50">
          <div className="max-w-4xl mx-auto py-12 px-6 text-center">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Hideaki ITO. Built with Next.js & Tailwind CSS.
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}