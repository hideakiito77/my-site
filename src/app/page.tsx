import { publications } from "@/data/publications";
import { presentations } from "@/data/presentations";
import PublicationItem from "@/components/PublicationItem";

export default function Home() {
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
      {/* 1. 自己紹介セクション (Hero Section) */}
      <section id="about" className="relative p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex flex-col md:flex-row items-center gap-10">
        <div className="absolute top-4 right-4 text-blue-200/50 font-serif text-8xl select-none"></div>
        <div className="w-48 h-48 bg-slate-200 rounded-full flex-shrink-0 overflow-hidden border-4 border-white shadow-lg relative z-10">
          {/* 画像がある場合は <img src="/profile.jpg" /> に差し替え */}
          {/*<div className="w-full h-full flex items-center justify-center text-slate-400">Photo</div>*/}
          <img src="profile.png" alt="Hideaki ITO" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-4 text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight">伊東 秀晃 / Hideaki ITO</h1>
          <p className="text-xl text-blue-600 font-medium">東京大学 大学院工学系研究科 社会基盤学専攻 M2</p>
          <p className="text-slate-600 leading-relaxed">
            AIと物理シミュレーションの融合によるシミュレーションモデルの構築を研究開発しています．
            地震工学と計算科学に興味があります．
          </p>
        </div>
      </section>

      {/* 2. 経歴 (Experience/Timeline) */}
      <section id="experience" className="space-y-8">
        <h2 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Experience</h2>
        <div className="space-y-6">
          <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200">
            <div className="mb-10 relative">
              <span className="absolute -left-[35px] top-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
              <time className="text-sm text-slate-500 font-mono">2024.04 - Present</time>
              <h3 className="text-lg font-bold">東京大学 大学院工学系研究科 社会基盤学専攻</h3>
              <p className="text-slate-600">修士課程 地震研(計算地球科学研究センター)</p>
            </div>
            <div className="relative">
              <span className="absolute -left-[35px] top-1 w-3 h-3 bg-slate-300 rounded-full border-2 border-white" />
              <time className="text-sm text-slate-500 font-mono">2020.04 - 2024.03</time>
              <h3 className="text-lg font-bold">東京大学 工学部 社会基盤学科</h3>
              <p className="text-slate-600">学士</p>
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