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

import styles from "./RoadmapSection.module.scss";

gsap.registerPlugin(ScrollTrigger);

export function RoadmapReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const section = root.closest("section");
    if (!section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = root.querySelectorAll<HTMLElement>("[data-roadmap-word]");
    const overline = root.querySelector<HTMLElement>("[data-roadmap-overline]");
    const lead = root.querySelector<HTMLElement>("[data-roadmap-lead]");
    const rule = root.querySelector<HTMLElement>("[data-roadmap-rule]");
    const intro = root.querySelector<HTMLElement>("[data-roadmap-intro]");
    const track = root.querySelector<HTMLElement>("[data-roadmap-track]");
    const rail = root.querySelector<HTMLElement>("[data-roadmap-rail]");
    const cards = root.querySelectorAll<HTMLElement>("[data-roadmap-card]");

    const revealTargets = [
      ...words,
      ...(overline ? [overline] : []),
      ...(lead ? [lead] : []),
      ...(rule ? [rule] : []),
      ...(rail ? [rail] : []),
      ...cards,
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
          y: 26,
          x: i % 2 === 0 ? -38 : 38,
          scale: 0.9,
          rotation: i % 2 === 0 ? -2.2 : 2.2,
          force3D: true,
        });
      });

      if (overline) {
        gsap.set(overline, {
          opacity: 0,
          y: 16,
          letterSpacing: "0.24em",
        });
      }

      if (lead) {
        gsap.set(lead, {
          opacity: 0,
          y: 22,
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

      if (rail) {
        gsap.set(rail, {
          scaleY: 0,
          transformOrigin: "center top",
          force3D: true,
        });
      }

      cards.forEach((card) => {
        gsap.set(card, {
          opacity: 0,
          y: 56,
          rotateX: 13,
          transformPerspective: 1020,
          transformOrigin: "50% 0%",
          scale: 0.93,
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
          duration: 0.9,
          stagger: { each: 0.052, from: "center" },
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
            duration: 0.76,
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
            duration: 0.84,
            ease: "power3.inOut",
          },
          0.12,
        );
      }

      if (rule) {
        introTl.to(
          rule,
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power3.out",
          },
          0.22,
        );
      }

      if (track && rail) {
        const trackTl = gsap.timeline({
          scrollTrigger: viewportRevealScrollTrigger(track),
        });
        trackTl.to(
          rail,
          {
            scaleY: 1,
            duration: 1.12,
            ease: "power2.out",
          },
          0.18,
        );
      }

      cards.forEach((card) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.86,
          ease: "power3.out",
          scrollTrigger: viewportRevealScrollTrigger(card),
        });
      });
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
