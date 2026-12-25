import { Publication } from "@/types";
import PromptLink from "@/components/PromptLink";

export default function PublicationItem({ pub, index }: { pub: Publication; index: number }) {
  return (
    <div className="py-6 border-b border-[var(--border-subtle)] last:border-0 grid grid-cols-[2rem_1fr] gap-1">
      <span className="text-sm text-[var(--muted)] tabular-nums pt-0.5">[{index}]</span>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="leading-snug">{pub.title}</h3>
          <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">{pub.year}</span>
        </div>
        <p className="mt-1.5 text-sm text-[var(--muted)]">{pub.authors}</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-3 text-sm">
          <span className="text-[var(--muted)] italic">{pub.journal}</span>
          {pub.link && (
            <PromptLink href={pub.link} className="underline text-[var(--accent)] hover:opacity-70">
              View Paper
            </PromptLink>
          )}
        </div>
        {pub.description && (
          <p className="mt-2 text-sm text-[var(--muted)] leading-relaxed">
            {pub.description}
          </p>
        )}
      </div>
    </div>
  );
}
