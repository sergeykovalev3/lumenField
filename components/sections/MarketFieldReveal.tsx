"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

import { viewportRevealScrollTrigger } from "@/lib/viewportRevealTrigger";
import {
  clearLfAtmosphere,
  getLfAtmosphere,
  initLfAtmosphereHidden,
  revealLfAtmosphereInTimeline,
} from "@/lib/lfSectionAtmosphereReveal";

import styles from "./MarketField.module.scss";

gsap.registerPlugin(ScrollTrigger);

export function MarketFieldReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const section = root.closest("section");
    if (!section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = root.querySelectorAll<HTMLElement>("[data-market-word]");
    const overline = root.querySelector<HTMLElement>("[data-market-overline]");
    const lead = root.querySelector<HTMLElement>("[data-market-lead]");
    const rule = root.querySelector<HTMLElement>("[data-market-rule]");
    const intro = root.querySelector<HTMLElement>("[data-market-intro]");
    const panel = root.querySelector<HTMLElement>("[data-market-panel]");
    const tableRows = root.querySelectorAll<HTMLElement>("[data-market-row]");

    const revealTargets = [
      ...words,
      ...(overline ? [overline] : []),
      ...(lead ? [lead] : []),
      ...(rule ? [rule] : []),
      ...(panel ? [panel] : []),
      ...tableRows,
    ];

    if (mq.matches) {
      gsap.set(revealTargets, { clearProps: "all" });
      clearLfAtmosphere(section);
      return;
    }

    const ctx = gsap.context(() => {
      words.forEach((word, i) => {
        gsap.set(word, {
          opacity: 0,
          y: 24,
          x: i % 2 === 0 ? -32 : 32,
          scale: 0.9,
          rotation: i % 2 === 0 ? -1.8 : 1.8,
          force3D: true,
        });
      });

      if (overline) {
        gsap.set(overline, {
          opacity: 0,
          y: 14,
          letterSpacing: "0.22em",
        });
      }

      if (lead) {
        gsap.set(lead, {
          opacity: 0,
          y: 18,
          clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
        });
      }

      if (rule) {
        gsap.set(rule, {
          scaleX: 0,
          opacity: 1,
          transformOrigin: "left center",
          force3D: true,
        });
      }

      if (panel) {
        gsap.set(panel, {
          opacity: 0,
          y: 44,
          force3D: true,
        });
      }

      tableRows.forEach((row) => {
        gsap.set(row, {
          opacity: 0,
          y: 14,
          force3D: true,
        });
      });

      const atm = getLfAtmosphere(section);
      initLfAtmosphereHidden(atm);

      const introTl = gsap.timeline({
        scrollTrigger: viewportRevealScrollTrigger(intro ?? section),
      });

      revealLfAtmosphereInTimeline(atm, introTl, 0);

      introTl.to(
        words,
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotation: 0,
          duration: 0.88,
          stagger: { each: 0.055, from: "start" },
          ease: "expo.out",
        },
        0,
      );

      if (overline) {
        introTl.to(
          overline,
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0.06em",
            duration: 0.72,
            ease: "power3.out",
          },
          0.05,
        );
      }

      if (lead) {
        introTl.to(
          lead,
          {
            opacity: 1,
            y: 0,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.8,
            ease: "power3.inOut",
          },
          0.1,
        );
      }

      if (rule) {
        introTl.to(
          rule,
          {
            scaleX: 1,
            duration: 0.95,
            ease: "power3.out",
          },
          0.18,
        );
      }

      if (panel) {
        const panelTl = gsap.timeline({
          scrollTrigger: viewportRevealScrollTrigger(panel),
        });
        panelTl.to(
          panel,
          {
            opacity: 1,
            y: 0,
            duration: 0.86,
            ease: "power3.out",
          },
          0,
        );
        if (tableRows.length) {
          panelTl.to(
            tableRows,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.065,
              ease: "power3.out",
            },
            0.16,
          );
        }
      }
    }, root);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.motionRoot}>
      {children}
    </div>
  );
}
