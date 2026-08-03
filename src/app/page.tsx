"use client";
import { publications } from "@/data/publications";
import { presentations } from "@/data/presentations";
import PublicationItem from "@/components/PublicationItem";
import PresentationItem from "@/components/PresentationItem";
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

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-[var(--muted)] mb-8">
      {children}
    </h2>
  );
}

export default function Home() {
  const [lang, setLang] = useState<"ja" | "en">("ja");
  const t = content[lang]; // 現在選ばれている言語のデータを取得
  const [showAllPubs, setShowAllPubs] = useState(false);
  const [showAllPres, setShowAllPres] = useState(false);
  const INITIAL_COUNT = 3;
  const sortedPublications = publications.sort((a, b) => b.year - a.year);
  const sortedPresentations = presentations.sort((a, b) => b.year - a.year);
  const visiblePublications = showAllPubs ? sortedPublications : sortedPublications.slice(0, INITIAL_COUNT);
  const visiblePresentations = showAllPres ? sortedPresentations : sortedPresentations.slice(0, INITIAL_COUNT);
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-24">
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
      <button
        onClick={() => setLang(lang === "ja" ? "en" : "ja")}
        className="fixed top-5 right-6 z-50 text-xs tracking-wide text-[var(--muted)] hover:text-[var(--foreground)]"
      >
        {lang === "ja" ? "EN" : "JA"}
      </button>

      {/* 1. 自己紹介セクション (Hero Section) */}
      <section id="about" className="flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-full bg-[var(--surface)] border border-[var(--border-subtle)]">
          <img
            src="profile.png"
            alt="Hideaki ITO"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-4 text-center md:text-left">
          <h1 className="text-3xl font-bold tracking-tight">{t.title}</h1>
          <p className="text-[var(--color-accent)] font-medium">{t.subTitle}</p>
          <p className="text-[var(--muted)] leading-relaxed max-w-xl">
            {t.description}
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 pt-1">
            {[
              { name: "Google Scholar", url: "#" },
              { name: "GitHub", url: "#" },
              { name: "ORCID", url: "https://orcid.org/0009-0004-8611-1234" }
            ].map((link) => (
              <a
                key={link.name}
                href={link.url}
                target={link.url.startsWith("http") ? "_blank" : undefined}
                rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 経歴 (Experience/Timeline) */}
      <section id="experience">
        <SectionHeading>Education & Experience</SectionHeading>
        <div className="space-y-8">
          {[
            {
              date: "2026.04 - Present",
              ja: ["東京大学 大学院工学系研究科 社会基盤学専攻", "博士後期課程 地震研(計算地球科学研究センター)"],
              en: ["The University of Tokyo, Graduate School of Engineering", "Ph.D. Program, Dept. of Civil Engineering (ERI)"]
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
                <h3 className="font-semibold">{lang === "ja" ? item.ja[0] : item.en[0]}</h3>
                <p className="text-[var(--muted)] text-sm mt-0.5">{lang === "ja" ? item.ja[1] : item.en[1]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 興味・関心 (Interests) */}
      <section id="interests">
        <SectionHeading>Interests</SectionHeading>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
          {(lang === "ja"
            ? [
                "地震工学 / 地震動",
                "AIとシミュレーションの融合",
                "高性能計算",
                "弾性波動場解析",
                "計算地球科学",
              ]
            : [
                "Earthquake Engineering / Ground Motion",
                "AI + SIMULATION Integration",
                "High-Performance Computing",
                "Elastic Wavefield Simulation",
                "Computational Geoscience",
              ]
          ).map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-[var(--color-accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. 論文リスト (Publications) */}
      <section id="publications">
        <SectionHeading>Publications</SectionHeading>
        <div>
          {visiblePublications.map((pub) => (
            <PublicationItem key={pub.id} pub={pub} />
          ))}
        </div>
        {sortedPublications.length > INITIAL_COUNT && (
          <button
            onClick={() => setShowAllPubs(!showAllPubs)}
            className="mt-6 text-sm text-[var(--muted)] hover:text-[var(--color-accent)]"
          >
            {showAllPubs ? "Show less" : `Show all publications (${sortedPublications.length - INITIAL_COUNT} more)`}
          </button>
        )}
      </section>

      {/* 5. 発表リスト (Presentations) */}
      <section id="presentations">
        <SectionHeading>Presentations</SectionHeading>
        <div>
          {visiblePresentations.map((pub) => (
            <PresentationItem key={pub.id} pub={pub} />
          ))}
        </div>
        {sortedPresentations.length > INITIAL_COUNT && (
          <button
            onClick={() => setShowAllPres(!showAllPres)}
            className="mt-6 text-sm text-[var(--muted)] hover:text-[var(--color-accent)]"
          >
            {showAllPres ? "Show less" : `Show all presentations (${sortedPresentations.length - INITIAL_COUNT} more)`}
          </button>
        )}
      </section>

      {/* 6. 受賞 (Awards) */}
      <section id="awards">
        <SectionHeading>Awards</SectionHeading>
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
                <h3 className="font-medium leading-snug">{lang === "ja" ? item.ja[0] : item.en[0]}</h3>
                <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">{item.date}</span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{lang === "ja" ? item.ja[1] : item.en[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. 特技・趣味 (Skills) */}
      <section id="skills">
        <SectionHeading>Skills</SectionHeading>
        <div className="flex flex-wrap gap-2">
          {["C++", "FORTRAN", "C", "PyTorch"].map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 border border-[var(--border-subtle)] rounded-full text-sm text-[var(--muted)]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 8. その他 (Others) */}
      <section id="others">
        <SectionHeading>Others</SectionHeading>
        <ul className="grid grid-cols-1 gap-y-3">
          {(lang === "ja"
            ? [
                // "大学4年間は運動会ヨット部に所属．J/24クラス(6人乗りの24feet艇)．World Championships 2024@Siattleに行ったりしました．",
                // "音楽鑑賞．好きなアーティストはあげればキリがないが，宇多田ヒカル，杏里，Starship，July London，乃木坂46，ZARD，...",
                // "このサイトはGemini上でvibe codingをして作成しました．生成AIすごい．"
              ]
            : ["under construction"]
          ).map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-[var(--color-accent)]" />
              <span className="text-[var(--muted)]">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
