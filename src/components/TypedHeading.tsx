"use client";
import { useTypewriter } from "@/hooks/useTypewriter";
import TypingCursor from "@/components/TypingCursor";

export default function TypedHeading({ children }: { children: string }) {
  const { ref, typed, isTyping } = useTypewriter<HTMLHeadingElement>(children);

  return (
    <h2
      ref={ref}
      className="[font-variant:small-caps] text-2xl tracking-wide border-b border-[var(--border-subtle)] pb-2 mb-8"
    >
      {typed}
      {isTyping && <TypingCursor />}
    </h2>
  );
}
