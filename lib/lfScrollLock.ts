import { lfScrollTriggerRefreshPreserveY } from "@/lib/lfScrollTriggerSafe";

export type LfScrollLockSnapshot = {
  htmlOverflow: string;
  htmlScrollbarGutter: string;
  mainPaddingRight: string;
  headerPaddingRight: string;
};

function verticalScrollbarGapPx(): number {
  const root = document.documentElement;
  const layoutGap = window.innerWidth - root.clientWidth;
  if (layoutGap > 0) return layoutGap;
  const probe = document.createElement("div");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText =
    "position:fixed;overflow:scroll;top:-9999px;width:100px;height:100px;opacity:0;pointer-events:none";
  document.documentElement.appendChild(probe);
  const measured = probe.offsetWidth - probe.clientWidth;
  probe.remove();
  return measured;
}

function setOverflowStored(el: HTMLElement, stored: string) {
  if (!stored) el.style.removeProperty("overflow");
  else el.style.overflow = stored;
}

function setScrollbarGutterStored(el: HTMLElement, stored: string) {
  if (!stored) el.style.removeProperty("scrollbar-gutter");
  else el.style.setProperty("scrollbar-gutter", stored);
}

function setPaddingRightStored(el: HTMLElement, stored: string) {
  if (!stored) el.style.removeProperty("padding-right");
  else el.style.paddingRight = stored;
}

function applyLfScrollLock(): LfScrollLockSnapshot {
  const root = document.documentElement;
  const preserveScrollY = window.scrollY || root.scrollTop || 0;
  const gap = verticalScrollbarGapPx();
  const main = document.querySelector("main");
  const siteHeader = document.querySelector("header");
  const snapshot: LfScrollLockSnapshot = {
    htmlOverflow: root.style.overflow,
    htmlScrollbarGutter: root.style.getPropertyValue("scrollbar-gutter"),
    mainPaddingRight: main?.style.paddingRight ?? "",
    headerPaddingRight: siteHeader?.style.paddingRight ?? "",
  };
  root.style.overflow = "hidden";
  root.style.setProperty("scrollbar-gutter", "auto");
  if (gap > 0) {
    if (main) {
      const basePx =
        Number.parseFloat(getComputedStyle(main).paddingRight) || 0;
      main.style.paddingRight = `${basePx + gap}px`;
    }
    if (siteHeader) {
      const basePx =
        Number.parseFloat(getComputedStyle(siteHeader).paddingRight) || 0;
      siteHeader.style.paddingRight = `${basePx + gap}px`;
    }
  }
  window.scrollTo({
    top: preserveScrollY,
    left: 0,
    behavior: "instant",
  });
  return snapshot;
}

function releaseLfScrollLock(snapshot: LfScrollLockSnapshot) {
  const root = document.documentElement;
  setOverflowStored(root, snapshot.htmlOverflow);
  setScrollbarGutterStored(root, snapshot.htmlScrollbarGutter);
  const main = document.querySelector("main");
  if (main) {
    setPaddingRightStored(main, snapshot.mainPaddingRight);
  }
  const siteHeader = document.querySelector("header");
  if (siteHeader) {
    setPaddingRightStored(siteHeader, snapshot.headerPaddingRight);
  }

  requestAnimationFrame(() => {
    lfScrollTriggerRefreshPreserveY();
  });
}

let nestedDepth = 0;
let activeSnapshot: LfScrollLockSnapshot | null = null;

export function lockLfScrollSurface(): void {
  if (nestedDepth === 0) {
    activeSnapshot = applyLfScrollLock();
  }
  nestedDepth++;
}

export function unlockLfScrollSurface(): void {
  if (nestedDepth === 0) return;
  nestedDepth--;
  if (nestedDepth === 0 && activeSnapshot) {
    releaseLfScrollLock(activeSnapshot);
    activeSnapshot = null;
  }
}
