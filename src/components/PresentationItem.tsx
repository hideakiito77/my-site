import { Publication } from "@/types";

export default function PresentationItem({ pub }: { pub: Publication }) {
  return (
    <div className="py-6 border-b border-[var(--border-subtle)] last:border-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-medium leading-snug">{pub.title}</h3>
        <span className="shrink-0 text-sm text-[var(--muted)] tabular-nums">{pub.year}</span>
      </div>
      <p className="mt-1.5 text-sm text-[var(--muted)]">{pub.authors}</p>
      <p className="mt-2 text-sm text-[var(--muted)] italic">{pub.journal}</p>
      {pub.description && (
        <p className="mt-2 text-sm text-[var(--muted)]">{pub.description}</p>
      )}
    </div>
  );
}
