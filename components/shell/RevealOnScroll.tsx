"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

import { lfSafeScrollTriggerRefresh } from "@/lib/lfProgrammaticScrollGuard";

gsap.registerPlugin(ScrollTrigger);

export function RevealOnScroll({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let io: IntersectionObserver | undefined;

    const setup = requestAnimationFrame(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        requestAnimationFrame(() => setVisible(true));
        return;
      }

      io = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) setVisible(true);
        },
        { threshold: 0, rootMargin: "300px 0px 260px 0px" },
      );

      io.observe(el);
    });

    return () => {
      cancelAnimationFrame(setup);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    let alive = true;
    const refresh = () => {
      if (alive) lfSafeScrollTriggerRefresh();
    };
    const r1 = requestAnimationFrame(() => {
      requestAnimationFrame(refresh);
    });
    const t = window.setTimeout(refresh, 560);
    return () => {
      alive = false;
      cancelAnimationFrame(r1);
      window.clearTimeout(t);
    };
  }, [visible]);

  return (
    <div
      ref={rootRef}
      className={visible ? "lf-reveal lf-reveal--visible" : "lf-reveal"}
    >
      {children}
    </div>
  );
}
