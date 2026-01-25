"use client";
import { publications } from "@/data/publications";
import { presentations } from "@/data/presentations";
import PublicationItem from "@/components/PublicationItem";
import { useState } from "react";

const content = {
  ja: {
    title: "伊東 秀晃",
    subTitle: "東京大学 大学院工学系研究科 社会基盤学専攻",
    description: "AIと物理シミュレーションを融合した次世代の解析モデルを研究。地震工学と計算科学を軸に、より強靭な社会基盤の実現を目指しています。",
    research: "研究領域",
    publications: "研究業績"
  },
  en: {
    title: "Hideaki Ito",
    subTitle: "Graduate Student, The University of Tokyo",
    description: "Developing next-generation simulation models through the integration of AI and physics-based engineering. Focused on Earthquake Engineering and Computational Science.",
    research: "Research Interests",
    publications: "Publications"
  }
};

export default function Home() {
  const [lang, setLang] = useState<"ja" | "en">("ja");
  const t = content[lang]; // 現在選ばれている言語のデータを取得
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "伊東 秀晃",
            "alternateName": "Hideaki ITO",
            "affiliation": {
              "@type": "Organization",
              "name": "東京大学 大学院工学系研究科"
            },
            "url": "https://hideakiito77.github.io/my-site/",
            "jobTitle": "Graduate Student",
            "description": "AIと物理シミュレーションの融合によるシミュレーションモデルの構築を研究開発"
          })
        }}
      />
      <nav className="fixed top-8 right-8 z-50">
        <button 
          onClick={() => setLang(lang === "ja" ? "en" : "ja")}
          className="text-[10px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 transition-opacity border-b border-slate-900 pb-1 font-sans"
        >
          {lang === "ja" ? "English" : "Japanese"}
        </button>
      </nav>
      {/* 1. 自己紹介セクション (Hero Section) */}
      <section 
        id="about" 
        className="relative p-10 md:p-16 rounded-[2.5rem] bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row items-center gap-12 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
      >
        <div className="w-48 h-48 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-50 relative z-10">
          <img 
            src="profile.png" 
            alt="Hideaki ITO" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="space-y-6 text-center md:text-left relative z-10">
          <div className="space-y-2"></div>
          <h1 className="text-4xl font-extrabold tracking-tight">{t.title}</h1>
          <p className="text-xl text-blue-600 font-medium">{t.subTitle}</p>
          <p className="text-slate-500 leading-relaxed font-light text-lg max-w-xl">
            {t.description}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 pt-2">
            {[
              { name: "Google Scholar", url: "#" },
              { name: "GitHub", url: "#" },
              { name: "ORCID", url: "#" }
            ].map((link) => (
              <a 
                key={link.name}
                href={link.url} 
                className="text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 経歴 (Experience/Timeline) */}
      <section id="experience" className="space-y-8">
        <h2 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">{lang === "ja" ? "Education & Experience" : "Education & Experience"}</h2>
        <div className="space-y-6">
          <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200">
            <div className="mb-10 relative">
              <span className="absolute -left-[35px] top-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
              <time className="text-sm text-slate-500 font-mono">
                2024.04 - Present
              </time>
              <h3 className="text-lg font-bold">
                {lang === "ja" 
                  ? "東京大学 大学院工学系研究科 社会基盤学専攻" 
                  : "The University of Tokyo, Graduate School of Engineering"}
              </h3>
              <p className="text-slate-600">
                {lang === "ja" 
                  ? "修士課程 地震研(計算地球科学研究センター)" 
                  : "Master's Program, Dept. of Civil Engineering (ERI)"}
              </p>
            </div>
            <div className="relative">
              <span className="absolute -left-[35px] top-1 w-3 h-3 bg-slate-300 rounded-full border-2 border-white" />
              <time className="text-sm text-slate-500 font-mono">2020.04 - 2024.03</time>
              <h3 className="text-lg font-bold">
                {lang === "ja" 
                  ? "東京大学 工学部 社会基盤学科" 
                  : "The University of Tokyo, Faculty of Engineering"}
              </h3>
              <p className="text-slate-600">
                {lang === "ja" 
                  ? "学士" 
                  : "Bachelor's degree"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 論文リスト (Publications) */}
      <section id="publications" className="space-y-8">
        <h2 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Publications</h2>
        <div className="grid gap-4">
          {publications.map((pub) => (
            <PublicationItem key={pub.id} pub={pub} />
          ))}
        </div>
      </section>

      {/* 3. 論文リスト (Publications) */}
      <section id="presentations" className="space-y-8">
        <h2 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Presentations</h2>
        <div className="grid gap-4">
          {presentations.map((pub) => (
            <PublicationItem key={pub.id} pub={pub} />
          ))}
        </div>
      </section>

    </div>
  );
}