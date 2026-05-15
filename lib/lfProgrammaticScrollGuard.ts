import { ScrollTrigger } from "gsap/ScrollTrigger";

let guardDepth = 0;
let refreshQueued = false;

export function lfBeginProgrammaticViewportScroll(): void {
  guardDepth++;
}

export function lfEndProgrammaticViewportScroll(): void {
  guardDepth = Math.max(0, guardDepth - 1);
  if (guardDepth === 0 && refreshQueued) {
    refreshQueued = false;
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }
}

export function lfSafeScrollTriggerRefresh(): void {
  if (guardDepth > 0) {
    refreshQueued = true;
    return;
  }
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}
