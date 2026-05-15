"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type ReactNode } from "react";

import { viewportRevealScrollTrigger } from "@/lib/viewportRevealTrigger";
import {
  clearLfAtmosphere,
  clearLfDecorInSection,
  getLfAtmosphere,
  initLfAtmosphereHidden,
  initLfDecorHidden,
  revealLfAtmosphereInTimeline,
} from "@/lib/lfSectionAtmosphereReveal";

import styles from "./CommunitySection.module.scss";

gsap.registerPlugin(ScrollTrigger);

export function CommunityReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const section = root.closest("section");
    if (!section) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const card = root.querySelector<HTMLElement>("[data-community-card]");
    const copyCol = root.querySelector<HTMLElement>("[data-community-copy-col]");
    const emblemCol = root.querySelector<HTMLElement>(
      "[data-community-emblem-col]",
    );
    const words = root.querySelectorAll<HTMLElement>("[data-community-word]");
    const overline = root.querySelector<HTMLElement>("[data-community-overline]");
    const lead = root.querySelector<HTMLElement>("[data-community-lead]");
    const rule = root.querySelector<HTMLElement>("[data-community-rule]");
    const actions = root.querySelector<HTMLElement>("[data-community-actions]");
    const emblem = root.querySelector<HTMLElement>("[data-community-emblem]");
    const signals = root.querySelectorAll<HTMLElement>("[data-community-signal]");

    const revealTargets = [
      ...words,
      ...(overline ? [overline] : []),
      ...(lead ? [lead] : []),
      ...(rule ? [rule] : []),
      ...(actions ? [actions] : []),
      ...(emblem ? [emblem] : []),
      ...signals,
    ];

    if (mq.matches) {
      gsap.set(revealTargets, { clearProps: "all" });
      clearLfAtmosphere(section);
      clearLfDecorInSection(section);
      return;
    }

    const ctx = gsap.context(() => {
      words.forEach((word, i) => {
        gsap.set(word, {
          opacity: 0,
          y: 26,
          x: i % 2 === 0 ? -34 : 34,
          scale: 0.9,
          rotation: i % 2 === 0 ? -2 : 2,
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
          y: 20,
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

      if (actions) {
        gsap.set(actions, {
          opacity: 0,
          y: 40,
          rotateX: 10,
          transformPerspective: 980,
          transformOrigin: "50% 0%",
          scale: 0.94,
          force3D: true,
        });
      }

      if (emblem) {
        gsap.set(emblem, {
          opacity: 0,
          y: 28,
          scale: 0.92,
          rotateZ: -4,
          force3D: true,
        });
      }

      signals.forEach((row, i) => {
        gsap.set(row, {
          opacity: 0,
          y: 18,
          x: i % 2 === 0 ? -12 : 12,
          clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
          force3D: true,
        });
      });

      if (card) {
        const innerGlow = card.querySelector<HTMLElement>("[data-lf-decor]");
        if (innerGlow) {
          initLfDecorHidden(innerGlow, {
            scale: 1.04,
            transformOrigin: "50% 40%",
          });
        }
        gsap.set(card, {
          opacity: 0,
          y: 56,
          rotateX: 13,
          transformPerspective: 1020,
          transformOrigin: "50% 0%",
          scale: 0.93,
          force3D: true,
        });
        const cardTl = gsap.timeline({
          scrollTrigger: viewportRevealScrollTrigger(card),
        });
        if (innerGlow) {
          cardTl.to(
            innerGlow,
            {
              opacity: 0.85,
              scale: 1,
              duration: 0.88,
              ease: "power2.out",
            },
            0,
          );
        }
        cardTl.to(
          card,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.86,
            ease: "power3.out",
          },
          innerGlow ? 0.07 : 0,
        );
      }

      const atm = getLfAtmosphere(section);
      initLfAtmosphereHidden(atm);

      const copyTl = gsap.timeline({
        scrollTrigger: viewportRevealScrollTrigger(copyCol ?? section),
      });

      revealLfAtmosphereInTimeline(atm, copyTl, 0);

      copyTl.to(
        words,
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotation: 0,
          duration: 0.88,
          stagger: { each: 0.05, from: "center" },
          ease: "expo.out",
        },
        0,
      );

      if (overline) {
        copyTl.to(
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
        copyTl.to(
          lead,
          {
            opacity: 1,
            y: 0,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.82,
            ease: "power3.inOut",
          },
          0.11,
        );
      }

      if (rule) {
        copyTl.to(
          rule,
          {
            scaleX: 1,
            duration: 1,
            ease: "power3.out",
          },
          0.2,
        );
      }

      if (actions) {
        copyTl.to(
          actions,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.82,
            ease: "power3.out",
          },
          0.17,
        );
      }

      const emblemTl = gsap.timeline({
        scrollTrigger: viewportRevealScrollTrigger(emblemCol ?? section),
      });

      if (emblem) {
        emblemTl.to(
          emblem,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: 0,
            duration: 0.92,
            ease: "power3.out",
          },
          0.05,
        );
      }

      if (signals.length) {
        emblemTl.to(
          signals,
          {
            opacity: 1,
            y: 0,
            x: 0,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.72,
            stagger: 0.11,
            ease: "power3.out",
          },
          emblem ? 0.18 : 0,
        );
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
