// src/components/PublicationItem.tsx の修正案
import { FileText, ExternalLink, Calendar } from "lucide-react";
import { Publication } from "@/types";

export default function PublicationItem({ pub }: { pub: Publication }) {
  return (
    <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex items-start gap-4">
        <div className="mt-1 p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <FileText size={20} />
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-slate-800 leading-snug">{pub.title}</h3>
          <p className="text-sm text-slate-500">{pub.authors}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1"><Calendar size={14} /> {pub.year}</span>
            <span className="bg-slate-100 px-2 py-1 rounded text-slate-600">{pub.journal}</span>
            {pub.link && (
              <a href={pub.link} className="flex items-center gap-1 text-blue-500 hover:text-blue-700">
                <ExternalLink size={14} /> View Paper
              </a>
            )}
          </div>
          <div className="pl-4 border-l-2 border-blue-50 bg-slate-50/50 py-2 pr-4">
          <p className="text-sm text-slate-600 leading-relaxed italic">
            {pub.description || "No abstract available."}
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}