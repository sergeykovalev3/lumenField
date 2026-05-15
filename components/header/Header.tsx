"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { useDemoNotice } from "@/components/shell/PageFrame";
import { lfScrollToHashHref } from "@/lib/lfHashScroll";
import { lockLfScrollSurface, unlockLfScrollSurface } from "@/lib/lfScrollLock";
import { PrimaryButton } from "@/components/ui/buttons";
import { createPortal } from "react-dom";

import styles from "./Header.module.scss";

const links = [
  { href: "#manifesto", label: "Mission" },
  { href: "#membership", label: "Membership" },
  { href: "#governance", label: "Treasury" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#market-field", label: "Market" },
] as const;

const SECTION_ORDER = [
  "top",
  "manifesto",
  "membership",
  "governance",
  "roadmap",
  "signal",
  "market-field",
] as const;

const NAV_IDS = new Set([
  "manifesto",
  "membership",
  "governance",
  "roadmap",
  "market-field",
]);

const NAV_SPY_ACTIVATION_LEAD_PX = 112;

function headerMarkerPx() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--lf-header-h")
    .trim();
  const n = parseFloat(raw);
  return (Number.isFinite(n) ? n : 88) + 20;
}

function resolveNavActiveHref(): string | null {
  const threshold = headerMarkerPx() + NAV_SPY_ACTIVATION_LEAD_PX;
  let activeId: string | null = null;
  for (const id of SECTION_ORDER) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= threshold) {
      activeId = id;
    }
  }
  return activeId && NAV_IDS.has(activeId) ? `#${activeId}` : null;
}

export function Header() {
  const demo = useDemoNotice();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const drawerShellRef = useRef<HTMLElement>(null);
  const overlayRootRef = useRef<HTMLDivElement>(null);
  const mobileNavId = useId();
  const mobileOpenRef = useRef(false);
  const mobileScrollLockHeldRef = useRef(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalHostReady, setPortalHostReady] = useState(false);
  const spyLockHrefRef = useRef<string | null>(null);
  const spyUnlockTimerRef = useRef<number | null>(null);
  const spyResumeDedupeYRef = useRef<number | null>(null);

  const finalizeNavSpyUnlock = useCallback(() => {
    if (spyUnlockTimerRef.current !== null) {
      window.clearTimeout(spyUnlockTimerRef.current);
      spyUnlockTimerRef.current = null;
    }
    spyLockHrefRef.current = null;
    spyResumeDedupeYRef.current = null;

    const next = resolveNavActiveHref();
    setActiveHref((prev) => (prev === next ? prev : next));
  }, []);

  const armNavSpyLock = useCallback(
    (href: string) => {
      const id = href.startsWith("#") ? href.slice(1) : "";
      if (!NAV_IDS.has(id)) return;

      spyResumeDedupeYRef.current = null;

      if (spyUnlockTimerRef.current !== null) {
        window.clearTimeout(spyUnlockTimerRef.current);
        spyUnlockTimerRef.current = null;
      }
      spyLockHrefRef.current = href;
      setActiveHref(href);
    },
    [],
  );

  const releaseMobileScrollLock = useCallback(() => {
    if (!mobileScrollLockHeldRef.current) return;
    mobileScrollLockHeldRef.current = false;
    unlockLfScrollSurface();
  }, []);

  const closeMobile = useCallback(() => {
    releaseMobileScrollLock();
    setMobileOpen(false);
  }, [releaseMobileScrollLock]);

  const toggleMobile = useCallback(() => {
    if (mobileOpenRef.current) {
      releaseMobileScrollLock();
    }
    setMobileOpen((o) => !o);
  }, [releaseMobileScrollLock]);

  const scrollMobileNavToSection = useCallback(
    (href: string, opts?: { immediate?: boolean }) => {
      lfScrollToHashHref(href, {
        immediate: opts?.immediate ?? false,
      });
    },
    [],
  );

  useLayoutEffect(() => {
    mobileOpenRef.current = mobileOpen;
  }, [mobileOpen]);

  useEffect(() => {
    queueMicrotask(() => {
      setPortalHostReady(true);
    });
  }, []);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const apply = () => {
      document.documentElement.style.setProperty(
        "--lf-header-h",
        `${el.offsetHeight}px`,
      );
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, []);

  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    const NAV_SPY_RESUME_MS = 280;

    let rafId = 0;

    const bumpSpyResumeTimer = () => {
      if (spyLockHrefRef.current === null) return;
      if (spyUnlockTimerRef.current !== null) {
        window.clearTimeout(spyUnlockTimerRef.current);
      }
      spyUnlockTimerRef.current = window.setTimeout(() => {
        spyUnlockTimerRef.current = null;
        spyResumeDedupeYRef.current = null;
        finalizeNavSpyUnlock();
      }, NAV_SPY_RESUME_MS);
    };

    const computeFromScroll = () => {
      if (spyLockHrefRef.current !== null) return;
      const next = resolveNavActiveHref();
      setActiveHref((prev) => (prev === next ? prev : next));
    };

    const queueSpyRead = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        computeFromScroll();
      });
    };

    const shouldBumpSpyResumeFromScrollMovement = (): boolean => {
      if (spyLockHrefRef.current === null) {
        spyResumeDedupeYRef.current = null;
        return false;
      }
      const y = Math.round(
        window.scrollY ?? document.documentElement.scrollTop ?? 0,
      );
      const prev = spyResumeDedupeYRef.current;
      if (prev !== null && prev === y) return false;
      spyResumeDedupeYRef.current = y;
      return true;
    };

    const scheduleFromScrollSignals = () => {
      if (shouldBumpSpyResumeFromScrollMovement()) {
        bumpSpyResumeTimer();
      }
      queueSpyRead();
    };

    const scheduleFromViewportResize = () => {
      finalizeNavSpyUnlock();
      queueSpyRead();
    };

    const unlockIfManualScrollWhileLocked = () => {
      if (spyLockHrefRef.current !== null) {
        finalizeNavSpyUnlock();
      }
    };

    const onScrollEnd = () => {
      if (spyLockHrefRef.current !== null) {
        finalizeNavSpyUnlock();
      }
    };

    const scheduleFromDomStable = () => {
      queueSpyRead();
    };

    scheduleFromScrollSignals();

    window.addEventListener("scroll", scheduleFromScrollSignals, {
      passive: true,
    });
    window.addEventListener("resize", scheduleFromViewportResize, {
      passive: true,
    });
    window.addEventListener(
      "wheel",
      unlockIfManualScrollWhileLocked,
      { passive: true },
    );

    window.addEventListener("scrollend", onScrollEnd);

    let debounce = 0;
    const onDomChange = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(scheduleFromDomStable, 120);
    };

    const mo = new MutationObserver(onDomChange);
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", scheduleFromScrollSignals);
      window.removeEventListener("resize", scheduleFromViewportResize);
      window.removeEventListener("wheel", unlockIfManualScrollWhileLocked);

      window.removeEventListener("scrollend", onScrollEnd);

      mo.disconnect();
      window.clearTimeout(debounce);
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }

      if (spyUnlockTimerRef.current !== null) {
        window.clearTimeout(spyUnlockTimerRef.current);
        spyUnlockTimerRef.current = null;
      }
    };
  }, [finalizeNavSpyUnlock]);

  useLayoutEffect(() => {
    if (!mobileOpen) return;

    let cancelled = false;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (cancelled || !mobileOpenRef.current) return;
        if (!mobileScrollLockHeldRef.current) {
          lockLfScrollSurface();
          mobileScrollLockHeldRef.current = true;
        }
      });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMobile();
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, closeMobile]);

  useEffect(() => {
    return () => {
      if (mobileScrollLockHeldRef.current) {
        mobileScrollLockHeldRef.current = false;
        unlockLfScrollSurface();
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!mobileOpen || !portalHostReady) return;
    const id = requestAnimationFrame(() => drawerCloseRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [mobileOpen, portalHostReady]);

  const mobilePortal = portalHostReady
    ? createPortal(
        <div
          ref={overlayRootRef}
          data-lf-nav-overlay=""
          id={mobileNavId}
          className={`${styles.mobileLayer} ${mobileOpen ? styles.mobileLayerOpen : ""}`}
          aria-hidden={!mobileOpen}
        >
          <button
            type="button"
            className={styles.mobileScrim}
            tabIndex={mobileOpen ? 0 : -1}
            aria-label="Close navigation"
            onClick={() => {
              closeMobile();
              requestAnimationFrame(() => menuButtonRef.current?.focus());
            }}
          />
          <aside
            ref={drawerShellRef}
            className={`${styles.drawer} ${mobileOpen ? styles.drawerOpen : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Primary navigation"
          >
            <div className={styles.drawerTop}>
              <div className={styles.drawerTopText}>
                <span className={styles.drawerKicker}>On this page</span>
                <span className={styles.drawerHeading}>Sections</span>
              </div>
              <button
                ref={drawerCloseRef}
                type="button"
                className={styles.drawerClose}
                aria-label="Close menu"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  closeMobile();
                  requestAnimationFrame(() => menuButtonRef.current?.focus());
                }}
              >
                <span aria-hidden className={styles.drawerCloseIcon} />
              </button>
            </div>
            <div className={styles.drawerBody}>
              <nav aria-label="Page sections">
                <ul className={styles.drawerList}>
                  {links.map((item) => {
                    const active = item.href === activeHref;
                    return (
                      <li key={item.href} className={styles.drawerLi}>
                        <a
                          href={item.href}
                          className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ""}`}
                          aria-current={active ? "page" : undefined}
                          tabIndex={mobileOpen ? 0 : -1}
                          onClick={(e) => {
                            e.preventDefault();
                            armNavSpyLock(item.href);
                            closeMobile();
                            requestAnimationFrame(() => {
                              requestAnimationFrame(() => {
                                const reduce = window.matchMedia(
                                  "(prefers-reduced-motion: reduce)",
                                ).matches;
                                scrollMobileNavToSection(item.href, {
                                  immediate: reduce,
                                });
                              });
                            });
                          }}
                        >
                          <span className={styles.drawerLinkLabel}>{item.label}</span>
                          <span className={styles.drawerCaret} aria-hidden />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
            <div className={styles.drawerFooter}>
              <p className={styles.drawerFooterNote}>
                Layout and copy match what members see in the product. On-chain
                settlement turns on after your workspace is fully connected.
              </p>
              <PrimaryButton
                block
                className={styles.drawerCta}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  closeMobile();
                  demo();
                }}
              >
                How this works
              </PrimaryButton>
            </div>
          </aside>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <header ref={headerRef} className={styles.header}>
        <div className={styles.wrap}>
          <a className={styles.logo} href="#top">
            Lumen<span className={styles.logoAccent}> Field</span>
          </a>
          <nav className={styles.nav} aria-label="Primary navigation">
            {links.map((item) => {
              const active = item.href === activeHref;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => armNavSpyLock(item.href)}
                >
                  <span className={styles.navLabel}>{item.label}</span>
                </a>
              );
            })}
          </nav>
          <div className={styles.controls}>
            <PrimaryButton className={styles.headerCta} onClick={demo}>
              How this works
            </PrimaryButton>
            <button
              ref={menuButtonRef}
              type="button"
              className={`${styles.menuToggle} ${mobileOpen ? styles.menuToggleOpen : ""}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileNavId}
              onClick={toggleMobile}
            >
              <span className={styles.menuToggleInner} aria-hidden>
                <span className={styles.menuBar} />
                <span className={styles.menuBar} />
                <span className={styles.menuBar} />
              </span>
            </button>
          </div>
        </div>
      </header>
      {mobilePortal}
    </>
  );
}
