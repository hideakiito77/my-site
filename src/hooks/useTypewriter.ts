"use client";
import { useEffect, useRef, useState } from "react";

export function useTypewriter<T extends HTMLElement = HTMLElement>(
  text: string,
  opts?: { speed?: number; skipIfVisibleOnMount?: boolean }
) {
  const speed = opts?.speed ?? 45;
  const skipIfVisibleOnMount = opts?.skipIfVisibleOnMount ?? true;

  const ref = useRef<T>(null);
  const skipAnimationRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      skipAnimationRef.current = true;
      setStarted(true);
      return;
    }
    // The first callback fires immediately with whatever is already on
    // screen at mount — treat that as "already visible", not "scrolled
    // into view", and skip the typing animation for it (unless the
    // caller wants it to always animate, e.g. above-the-fold text).
    let isFirstCallback = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (isFirstCallback && skipIfVisibleOnMount) skipAnimationRef.current = true;
          setStarted(true);
          observer.disconnect();
        }
        isFirstCallback = false;
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!started) return;
    if (skipAnimationRef.current) {
      setTyped(text);
      return;
    }
    const chars = Array.from(text);
    let i = 0;
    setTyped("");
    const id = setInterval(() => {
      i++;
      setTyped(chars.slice(0, i).join(""));
      if (i >= chars.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [started, text, speed]);

  const isTyping = started && !skipAnimationRef.current && typed !== text;

  return { ref, typed, isTyping };
}
