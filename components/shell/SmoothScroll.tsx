"use client";

import { useEffect } from "react";

import { lfScrollToHashHref } from "@/lib/lfHashScroll";

function lfDocumentScrollProgress(): number {
  const el = document.documentElement;
  const max = el.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return window.scrollY / max;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const tick = () => {
      document.documentElement.style.setProperty(
        "--lf-scroll",
        String(lfDocumentScrollProgress()),
      );
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      document.documentElement.style.removeProperty("--lf-scroll");
    };
  }, []);

  useEffect(() => {
    const onClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const node = e.target;
      if (!(node instanceof Element)) return;

      const anchor = node.closest("a");
      if (!anchor || !(anchor instanceof HTMLAnchorElement)) return;

      if (anchor.closest("[data-lf-nav-overlay]")) return;

      const raw = anchor.getAttribute("href");
      if (!raw || raw.charAt(0) !== "#" || raw === "#") return;

      e.preventDefault();
      lfScrollToHashHref(raw);
    };

    document.addEventListener("click", onClickCapture, true);
    return () => document.removeEventListener("click", onClickCapture, true);
  }, []);

  return <>{children}</>;
}
