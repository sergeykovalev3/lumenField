import {
  lfBeginProgrammaticViewportScroll,
  lfEndProgrammaticViewportScroll,
} from "@/lib/lfProgrammaticScrollGuard";
import { lfAlignedScrollYForElement } from "@/lib/lfScrollTriggerSafe";

function lfScheduleEndProgrammaticScroll(opts: {
  immediate: boolean;
  targetY: number;
}): void {
  const finishOnce = () => {
    lfEndProgrammaticViewportScroll();
  };

  if (opts.immediate) {
    requestAnimationFrame(() => {
      requestAnimationFrame(finishOnce);
    });
    return;
  }

  let done = false;
  const epsilon = 28;
  let lastY = window.scrollY;
  let stableFrames = 0;
  let raf = 0;
  const start = performance.now();
  const hardCap = window.setTimeout(() => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    finishOnce();
  }, 4500);

  const tick = () => {
    if (done) return;
    const y = window.scrollY;
    const elapsed = performance.now() - start;
    const near = Math.abs(y - opts.targetY) <= epsilon;
    const still = Math.abs(y - lastY) < 1;
    lastY = y;
    if (near && still && elapsed > 90) {
      stableFrames++;
      if (stableFrames >= 5) {
        done = true;
        window.clearTimeout(hardCap);
        finishOnce();
        return;
      }
    } else {
      stableFrames = 0;
    }
    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
}

export function lfScrollToHashHref(
  href: string,
  opts?: { immediate?: boolean },
): boolean {
  if (!href.startsWith("#")) return false;

  const id = href.slice(1);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const immediate = opts?.immediate ?? reduce;
  const behavior: ScrollBehavior = immediate ? "auto" : "smooth";

  if (!id) {
    lfBeginProgrammaticViewportScroll();
    window.scrollTo({ top: 0, left: 0, behavior });
    const path = `${window.location.pathname}${window.location.search}`;
    if (window.location.hash) {
      window.history.replaceState(null, "", path);
    }
    lfScheduleEndProgrammaticScroll({ immediate, targetY: 0 });
    return true;
  }

  if (!/^[a-z][a-z0-9_-]*$/i.test(id)) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  const targetY = lfAlignedScrollYForElement(el);
  lfBeginProgrammaticViewportScroll();
  window.scrollTo({ top: targetY, left: 0, behavior });
  const nextHash = `#${el.id}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${nextHash}`,
    );
  }
  lfScheduleEndProgrammaticScroll({ immediate, targetY });
  return true;
}
