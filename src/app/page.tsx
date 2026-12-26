"use client";
import { publications } from "@/data/publications";
import { presentations } from "@/data/presentations";
import PublicationItem from "@/components/PublicationItem";
import PresentationItem from "@/components/PresentationItem";
import PromptLink from "@/components/PromptLink";
import TypedHeading from "@/components/TypedHeading";
import TypingCursor from "@/components/TypingCursor";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useState } from "react";

const content = {
  ja: {
    title: "伊東 秀晃",
    subTitle: "東京大学 大学院工学系研究科 社会基盤学専攻",
    description: "AIと物理シミュレーションを融合した次世代の解析手法を研究．地震工学と計算科学に興味を持っています．"
  },
  en: {
    title: "Hideaki Ito",
    subTitle: "Graduate Student, The University of Tokyo",
    description: "Developing next-generation simulation models through the integration of AI and physics-based engineering. Focused on Earthquake Engineering and Computational Science."
  }
};

const NAV_ITEMS = [
  { id: "about", ja: "概要", en: "About" },
  { id: "education", ja: "経歴", en: "Education" },
  { id: "publications", ja: "論文", en: "Publications" },
  { id: "presentations", ja: "発表", en: "Presentations" },
  { id: "awards", ja: "受賞", en: "Awards" },
  { id: "skills", ja: "スキル", en: "Skills" },
];

const EXTERNAL_LINKS = [
  { name: "Google Scholar", url: "#" },
  { name: "GitHub", url: "#" },
  { name: "ORCID", url: "https://orcid.org/0009-0004-8611-1234" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/hideaki-ito-ab0a66291/" }
];

export default function Home() {
  const [lang, setLang] = useState<"ja" | "en">("ja");
  const t = content[lang];
  const [showAllPubs, setShowAllPubs] = useState(false);
  const [showAllPres, setShowAllPres] = useState(false);
  const INITIAL_COUNT = 3;
  const sortedPublications = publications.sort((a, b) => b.year - a.year);
  const sortedPresentations = presentations.sort((a, b) => b.year - a.year);
  const visiblePublications = showAllPubs ? sortedPublications : sortedPublications.slice(0, INITIAL_COUNT);
  const visiblePresentations = showAllPres ? sortedPresentations : sortedPresentations.slice(0, INITIAL_COUNT);
  const { ref: heroRef, typed: heroTyped, isTyping: heroIsTyping } = useTypewriter<HTMLParagraphElement>(
    t.description,
    { skipIfVisibleOnMount: false }
  );

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": content.ja.title,
            "alternateName": content.en.title,
            "affiliation": {
              "@type": "Organization",
              "name": content.ja.subTitle
            },
            "url": "https://hideakiito77.github.io/my-site/",
            "jobTitle": "Ph.D. Student",
            "description": content.ja.description,
            "sameAs": EXTERNAL_LINKS.filter((l) => l.url.startsWith("http")).map((l) => l.url)
          })
        }}
      />

      <div className="grid lg:grid-cols-[240px_1fr] gap-12 lg:gap-20 py-14 lg:py-24">
        {/* サイドバー：氏名・ナビゲーション・外部リンク */}
        <aside className="lg:sticky lg:top-16 lg:self-start lg:h-fit space-y-10">
          <div className="flex items-center gap-4 lg:flex-col lg:items-start">
            <div className="w-16 h-16 lg:w-24 lg:h-24 flex-shrink-0 overflow-hidden border border-[var(--border-subtle)]">
              <img src="profile.png" alt="Hideaki ITO" className="w-full h-full object-cover grayscale-[15%]" />
            </div>
            <div className="lg:pt-1">
              <h1 className="text-xl lg:text-2xl font-medium tracking-tight">{t.title}</h1>
              <p className="text-sm text-[var(--muted)] mt-1 leading-snug">{t.subTitle}</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <PromptLink key={item.id} href={`#${item.id}`} className="text-[var(--muted)] hover:text-[var(--foreground)]">
                {lang === "ja" ? item.ja : item.en}
              </PromptLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-2 text-sm">
            {EXTERNAL_LINKS.map((link) => (
              <PromptLink
                key={link.name}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="underline text-[var(--muted)] hover:text-[var(--accent)]"
              >
                {link.name}
              </PromptLink>
            ))}
            <PromptLink
              onClick={() => setLang(lang === "ja" ? "en" : "ja")}
              className="text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              {lang === "ja" ? "English" : "日本語"}
            </PromptLink>
          </div>
        </aside>

        {/* メインコンテンツ */}
        <main className="min-w-0 space-y-16">
          {/* 1. 概要 (About) */}
          <section id="about">
            <div className="paper-grain border-l-2 border-[var(--accent)] px-6 py-5 md:px-8 md:py-6">
              <p ref={heroRef} className="font-sans text-xl leading-relaxed max-w-2xl text-justify">
                {heroTyped}
                {heroIsTyping && <TypingCursor />}
              </p>
            </div>
          </section>

          {/* 2. 経歴 (Education) */}
          <section id="education">
            <TypedHeading>{lang === "ja" ? "経歴" : "Education"}</TypedHeading>
            <div className="space-y-8">
              {[
                {
                  date: "2026.04 - Present",
                  ja: ["東京大学 大学院工学系研究科 社会基盤学専攻", "博士後期課程 地震研(日本学術振興会特別研究員 DC2，2027.04–)"],
                  en: ["The University of Tokyo, Graduate School of Engineering", "Ph.D. Program, Dept. of Civil Engineering (JSPS Research Fellow DC2, 2027.04–)"]
                },
                {
                  date: "2024.04 - 2026.03",
                  ja: ["東京大学 大学院工学系研究科 社会基盤学専攻", "修士課程 地震研"],
                  en: ["The University of Tokyo, Graduate School of Engineering", "Master's Program, Dept. of Civil Engineering (ERI)"]
                },
                {
                  date: "2020.04 - 2024.03",
                  ja: ["東京大学 工学部 社会基盤学科", "学士"],
                  en: ["The University of Tokyo, Faculty of Engineering", "Bachelor's degree"]
                }
              ].map((item, index) => (
                <div key={index} className="grid grid-cols-[8rem_1fr] gap-6">
                  <time className="text-sm text-[var(--muted)] pt-0.5">{item.date}</time>
                  <div>
                    <h3 className="text-base">{lang === "ja" ? item.ja[0] : item.en[0]}</h3>
                    <p className="text-[var(--muted)] text-sm mt-0.5">{lang === "ja" ? item.ja[1] : item.en[1]}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. 興味・関心 (Interests) */}
          <section id="interests">
            <TypedHeading>Interests</TypedHeading>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
              {(lang === "ja"
                ? [
                    "地震工学",
                    "AIとシミュレーションの融合",
                    "都市デジタルツイン",
                    "計算地球科学",
                  ]
                : [
                    "Earthquake Engineering",
                    "AI + Simulation Integration",
                    "Urban Digital Twin",
                    "Computational Geoscience",
                  ]
              ).map((item, index) => (
                <li key={index} className="pl-4 border-l border-[var(--border-subtle)]">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* 4. 論文リスト (Publications) */}
          <section id="publications">
            <TypedHeading>Publications</TypedHeading>
            <div>
              {visiblePublications.map((pub, idx) => (
                <PublicationItem key={pub.id} pub={pub} index={idx + 1} />
              ))}
            </div>
            {sortedPublications.length > INITIAL_COUNT && (
              <PromptLink
                onClick={() => setShowAllPubs(!showAllPubs)}
                className="mt-6 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
              >
                {showAllPubs ? "Show less" : `Show all publications (${sortedPublications.length - INITIAL_COUNT} more)`}
              </PromptLink>
            )}
          </section>

          {/* 5. 発表リスト (Presentations) */}
          <section id="presentations">
            <TypedHeading>Presentations</TypedHeading>
            <div>
              {visiblePresentations.map((pub, idx) => (
                <PresentationItem key={pub.id} pub={pub} index={idx + 1} />
              ))}
            </div>
            {sortedPresentations.length > INITIAL_COUNT && (
              <PromptLink
                onClick={() => setShowAllPres(!showAllPres)}
                className="mt-6 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
              >
                {showAllPres ? "Show less" : `Show all presentations (${sortedPresentations.length - INITIAL_COUNT} more)`}
              </PromptLink>
            )}
          </section>

          {/* 6. 受賞 (Awards) */}
          <section id="awards">
            <TypedHeading>Awards</TypedHeading>
            <div>
              {[
                {
                  date: "2026",
                  ja: ["古市賞", "修士論文「高詳細デジタルツイン構築のための高性能波動場数値解析と深層学習サロゲートモデルの構築」に対し、東京大学大学院工学系研究科社会基盤学専攻より受賞。"],
                  en: ["Furuichi Award", "Awarded by the Department of Civil Engineering, The University of Tokyo, for the master's thesis \"Development of High-Performance Wavefield Numerical Analysis and Deep Learning Surrogate Models for High-Fidelity Digital Twin Construction.\""]
                }
              ].map((item, index) => (
                <div key={index} className="py-6 border-b border-[var(--border-subtle)] last:border-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base">{lang === "ja" ? item.ja[0] : item.en[0]}</h3>
                    <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">{item.date}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--muted)] text-justify">{lang === "ja" ? item.ja[1] : item.en[1]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. 特技 (Skills) */}
          <section id="skills">
            <TypedHeading>Skills</TypedHeading>
            <p className="text-[var(--muted)]">
              {(lang === "ja"
                ? ["C++", "FORTRAN", "C", "PyTorch", "二級小型船舶免許"]
                : ["C++", "FORTRAN", "C", "PyTorch", "Class II Small Craft Operator's License"]
              ).join("  ·  ")}
            </p>
          </section>
        </main>
      </div>

      <footer className="border-t border-[var(--border-subtle)] py-10">
        <p className="text-xs text-[var(--muted)]">© {new Date().getFullYear()} Hideaki ITO</p>
      </footer>
    </div>
  );
}
