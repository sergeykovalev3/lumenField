export function viewportRevealScrollTrigger(trigger: Element) {
  return {
    trigger,
    scroller: document.documentElement,
    start: "top 88%",
    end: "bottom top",
    toggleActions: "play none none reverse" as const,
    invalidateOnRefresh: true,
    fastScrollEnd: true,
  };
}
