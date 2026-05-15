import { ScrollTrigger } from "gsap/ScrollTrigger";

export function lfAlignedScrollYForElement(el: HTMLElement): number {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--lf-header-h")
    .trim();
  const pad = parseFloat(raw);
  const headerPx = Number.isFinite(pad) ? pad : 88;
  const y = el.getBoundingClientRect().top + window.scrollY - headerPx;
  return Math.max(0, y);
}

export function lfScrollTriggerRefreshPreserveY(): void {
  const y = window.scrollY;
  ScrollTrigger.refresh();
  window.scrollTo({ top: y, left: 0, behavior: "instant" });
}
