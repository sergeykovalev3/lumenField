import gsap from "gsap";

export const LF_ATMOSPHERE_SELECTOR = "[data-lf-atmosphere]";

export function getLfAtmosphere(section: Element | null): HTMLElement | null {
  if (!section) return null;
  return section.querySelector<HTMLElement>(LF_ATMOSPHERE_SELECTOR);
}

export function clearLfAtmosphere(section: Element | null) {
  const el = getLfAtmosphere(section);
  if (el) gsap.set(el, { clearProps: "all" });
}

export function initLfAtmosphereHidden(el: HTMLElement | null) {
  if (!el) return;
  gsap.set(el, {
    opacity: 0,
    scale: 0.94,
    transformOrigin: "50% 45%",
    force3D: true,
  });
}

export function revealLfAtmosphereInTimeline(
  el: HTMLElement | null,
  tl: gsap.core.Timeline,
  position: number | string = 0,
) {
  if (!el) return;
  tl.to(
    el,
    {
      opacity: 1,
      scale: 1,
      duration: 0.82,
      ease: "power2.out",
    },
    position,
  );
}

export function clearLfDecorInSection(section: Element | null) {
  if (!section) return;
  section.querySelectorAll<HTMLElement>("[data-lf-decor]").forEach((node) => {
    gsap.set(node, { clearProps: "all" });
  });
}

export function initLfDecorHidden(el: HTMLElement | null, vars?: gsap.TweenVars) {
  if (!el) return;
  gsap.set(el, { opacity: 0, force3D: true, ...vars });
}
