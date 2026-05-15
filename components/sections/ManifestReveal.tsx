"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

import { viewportRevealScrollTrigger } from "@/lib/viewportRevealTrigger";

gsap.registerPlugin(ScrollTrigger);

const hiddenCopy = {
  opacity: 0,
  y: 32,
} as const;

const hiddenPanelInner = {
  opacity: 0,
  y: 28,
} as const;

const hiddenPanel = {
  opacity: 0,
  y: 36,
  x: 32,
} as const;

const shown = {
  opacity: 1,
  y: 0,
} as const;

const shownPanel = {
  opacity: 1,
  y: 0,
  x: 0,
} as const;

const hiddenLightLeft = {
  opacity: 0,
  x: -48,
  scale: 0.92,
} as const;

const hiddenLightRight = {
  opacity: 0,
  x: 48,
  scale: 0.92,
} as const;

export function ManifestReveal({
  children,
  wrapperClassName,
}: {
  children: ReactNode;
  wrapperClassName?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const section = wrap.closest("section");
    if (!section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      section.querySelectorAll("[data-manifest-reveal]").forEach((node) => {
        gsap.set(node, { clearProps: "all" });
      });
      const shell = section.querySelector("[data-manifest-panel]");
      if (shell) gsap.set(shell, { clearProps: "all" });
      section.querySelectorAll("[data-manifest-light]").forEach((node) => {
        gsap.set(node, { clearProps: "all" });
      });
      section.querySelectorAll("[data-manifest-decor-square]").forEach((node) => {
        gsap.set(node, { clearProps: "all" });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const panelShell = section.querySelector<HTMLElement>("[data-manifest-panel]");
      const copyEls = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll("[data-manifest-copy] [data-manifest-reveal]"),
      );
      const panelEls = panelShell
        ? gsap.utils.toArray<HTMLElement>(
            panelShell.querySelectorAll("[data-manifest-reveal]"),
          )
        : [];
      const glowLeft = section.querySelector<HTMLElement>('[data-manifest-light="left"]');
      const glowRight = section.querySelector<HTMLElement>('[data-manifest-light="right"]');
      const decorSquares = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll("[data-manifest-decor-square]"),
      );

      if (
        !panelShell &&
        copyEls.length === 0 &&
        panelEls.length === 0 &&
        decorSquares.length === 0 &&
        !glowLeft &&
        !glowRight
      ) {
        return;
      }

      const copyColumn = section.querySelector<HTMLElement>(
        "[data-manifest-copy]",
      );

      gsap.set(copyEls, hiddenCopy);
      gsap.set(panelEls, hiddenPanelInner);
      gsap.set(decorSquares, { opacity: 0 });
      if (panelShell) {
        gsap.set(panelShell, {
          ...hiddenPanel,
          transformOrigin: "center right",
        });
      }
      if (glowLeft) {
        gsap.set(glowLeft, { ...hiddenLightLeft, transformOrigin: "50% 50%" });
      }
      if (glowRight) {
        gsap.set(glowRight, { ...hiddenLightRight, transformOrigin: "50% 50%" });
      }

      const defaults = { force3D: true, duration: 0.7, ease: "power3.out" };

      const copyTrigger = copyColumn ?? section;
      const hasCopyIntro =
        copyEls.length > 0 ||
        decorSquares.length > 0 ||
        Boolean(glowLeft) ||
        Boolean(glowRight);

      if (hasCopyIntro) {
        const introTl = gsap.timeline({
          defaults,
          scrollTrigger: viewportRevealScrollTrigger(copyTrigger),
        });
        if (copyEls.length) {
          introTl.to(copyEls, { ...shown, stagger: 0 }, 0);
        }
        if (glowLeft) {
          introTl.to(
            glowLeft,
            {
              opacity: 0.92,
              x: 0,
              scale: 1,
              ease: "power2.out",
            },
            copyEls.length ? 0.06 : 0,
          );
        }
        if (glowRight) {
          introTl.to(
            glowRight,
            {
              opacity: 0.88,
              x: 0,
              scale: 1,
              ease: "power2.out",
            },
            copyEls.length ? 0.1 : 0.04,
          );
        }
        if (decorSquares.length) {
          introTl.to(
            decorSquares,
            { opacity: 0.38, stagger: 0.07, ease: "power2.out" },
            copyEls.length ? 0.12 : 0.05,
          );
        }
      }

      if (panelShell) {
        const panelTl = gsap.timeline({
          defaults,
          scrollTrigger: viewportRevealScrollTrigger(panelShell),
        });
        panelTl.to(panelShell, { ...shownPanel }, 0);
        if (panelEls.length) {
          panelTl.to(panelEls, { ...shown, stagger: 0 }, 0);
        }
      }
    }, section);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapRef} className={wrapperClassName}>
      {children}
    </div>
  );
}
