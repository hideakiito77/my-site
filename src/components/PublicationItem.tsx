import { ExternalLink } from "lucide-react";
import { Publication } from "@/types";

export default function PublicationItem({ pub }: { pub: Publication }) {
  return (
    <div className="py-6 border-b border-[var(--border-subtle)] last:border-0 group">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-medium leading-snug">{pub.title}</h3>
        <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">{pub.year}</span>
      </div>
      <p className="mt-1.5 text-sm text-[var(--muted)]">{pub.authors}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-[var(--muted)] italic">{pub.journal}</span>
        {pub.link && (
          <a
            href={pub.link}
            className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:opacity-70"
          >
            View Paper <ExternalLink size={13} />
          </a>
        )}
      </div>
      {pub.description && (
        <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
          {pub.description}
        </p>
      )}
    </div>
  );
}
