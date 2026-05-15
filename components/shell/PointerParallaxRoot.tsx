"use client";

import { useEffect } from "react";

const EASE = 0.034;

export function PointerParallaxRoot() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    const resetVars = () => {
      root.style.setProperty("--lf-pointer-tilt-x", "0");
      root.style.setProperty("--lf-pointer-tilt-y", "0");
    };

    if (mq.matches) {
      resetVars();
      return;
    }

    const smooth = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    let rafId = 0;

    const tick = () => {
      smooth.x += (target.x - smooth.x) * EASE;
      smooth.y += (target.y - smooth.y) * EASE;
      root.style.setProperty("--lf-pointer-tilt-x", smooth.x.toFixed(5));
      root.style.setProperty("--lf-pointer-tilt-y", smooth.y.toFixed(5));
      rafId = requestAnimationFrame(tick);
    };

    const applyPointer = (clientX: number, clientY: number) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      target.x = (clientX / w - 0.5) * 2;
      target.y = (clientY / h - 0.5) * 2;
    };

    const onPointerMove = (e: PointerEvent) => {
      applyPointer(e.clientX, e.clientY);
    };

    const releaseTarget = () => {
      target.x = 0;
      target.y = 0;
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        releaseTarget();
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", releaseTarget);
    document.documentElement.addEventListener("pointerleave", releaseTarget);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", releaseTarget);
      document.documentElement.removeEventListener("pointerleave", releaseTarget);
      document.removeEventListener("visibilitychange", onVisibility);
      resetVars();
    };
  }, []);

  return null;
}
