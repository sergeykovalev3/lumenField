"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";

import { viewportRevealScrollTrigger } from "@/lib/viewportRevealTrigger";

import styles from "./ManifestHeadline.module.scss";

gsap.registerPlugin(ScrollTrigger);

const TITLE_WORDS = ["Visibility", "is", "coordination."] as const;

export function ManifestHeadline() {
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = el.querySelectorAll<HTMLElement>(
      `.${styles.headline} .${styles.word}`,
    );

    if (mq.matches) {
      gsap.set(words, { opacity: 1, y: 0, rotateX: 0, clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(words, {
        opacity: 0,
        y: "0.45em",
        rotateX: 6,
        transformPerspective: 860,
        transformOrigin: "50% 90%",
      });

      gsap.timeline({
        scrollTrigger: viewportRevealScrollTrigger(el),
      }).to(words, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.7,
        stagger: 0,
        ease: "power2.out",
      });
    }, el);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={stageRef} className={styles.stage}>
      <h2 className={styles.headline}>
        {TITLE_WORDS.map((word, i) => (
          <span key={word} className={styles.word}>
            {word}
            {i < TITLE_WORDS.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </h2>
    </div>
  );
}
