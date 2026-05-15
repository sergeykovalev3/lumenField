"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { useDemoNotice } from "@/components/shell/PageFrame";
import { GhostButton, PrimaryButton } from "@/components/ui/buttons";

import styles from "./HeroSection.module.scss";

const LazyCanvas = dynamic(() => import("@/components/hero/HeroCanvas"), {
  loading: () => <div className={styles.canvasWait} aria-hidden />,
  ssr: false,
});

export function HeroSection() {
  const demo = useDemoNotice();
  const [canvasActive, setCanvasActive] = useState(true);
  const [docVisible, setDocVisible] = useState(true);

  useEffect(() => {
    const tick = () => {
      requestAnimationFrame(() => {
        setDocVisible(document.visibilityState === "visible");
      });
    };
    document.addEventListener("visibilitychange", tick);
    tick();
    return () => document.removeEventListener("visibilitychange", tick);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setCanvasActive(!mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const mountCanvas = canvasActive && docVisible;

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden>
        <div className={styles.mesh}>
          <div className={styles.meshParallax} />
        </div>
        <div className={styles.aurora}>
          <div className={styles.auroraParallax} />
        </div>
        <div className={styles.gradientFallback}>
          <div className={styles.gradientFallbackParallax} />
        </div>
        <div className={styles.orbits}>
          <span className={styles.orb}>
            <span className={styles.heroOrbBloom} />
          </span>
          <span className={styles.orb2}>
            <span className={`${styles.heroOrbBloom} ${styles.heroOrbBloomSecondary}`} />
          </span>
          <span className={styles.ring} />
        </div>
      </div>
      <div className={styles.heroCanvasSlot}>
        <div className={styles.canvasLayer}>
          <div className={styles.canvasInner}>
            {mountCanvas ? (
              <LazyCanvas />
            ) : (
              <div className={styles.canvasWait} aria-hidden />
            )}
          </div>
        </div>
      </div>
      <div className={styles.heroContent}>
        <div className={styles.inner}>
          <p className={styles.trust}>
            <span className={styles.trustLine}>
              Treasury visibility • quorum-ready governance
            </span>
          </p>
          <h1 className={styles.headline}>
            <span className={styles.headlineText}>
              Capital coordination, fully visible.
            </span>
          </h1>
          <p className={styles.lead}>
            Membership keys open a shared workspace for grants, voting, and
            treasury oversight—with a live{" "}
            <span className="mono">Market Field</span> so external markets stay
            legible next to your internal signals. Settlement layers connect
            when your organization is ready.
          </p>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <span
                className={`${styles.metricGlow} ${styles.metricGlow1}`}
                aria-hidden
              />
              <span className={`${styles.metricLabel} mono`}>Exposure cap</span>
              <span className={styles.metricValue}>12.4% policy</span>
            </div>
            <div className={styles.metric}>
              <span
                className={`${styles.metricGlow} ${styles.metricGlow2}`}
                aria-hidden
              />
              <span className={`${styles.metricLabel} mono`}>Epoch</span>
              <span className={styles.metricValue}>168h rolling</span>
            </div>
            <div className={styles.metric}>
              <span
                className={`${styles.metricGlow} ${styles.metricGlow3}`}
                aria-hidden
              />
              <span className={`${styles.metricLabel} mono`}>Access</span>
              <span className={styles.metricValue}>Key + delegates</span>
            </div>
          </div>
          <div className={styles.actions}>
            <PrimaryButton size="lg" className={styles.heroAction} onClick={demo}>
              Mint access key
            </PrimaryButton>
            <GhostButton size="lg" className={styles.heroAction} onClick={demo}>
              Explore delegation
            </GhostButton>
          </div>
        </div>
      </div>
    </section>
  );
}
