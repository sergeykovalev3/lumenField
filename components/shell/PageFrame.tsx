"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { PrimaryButton } from "@/components/ui/buttons";
import { lockLfScrollSurface, unlockLfScrollSurface } from "@/lib/lfScrollLock";

import styles from "./PageFrame.module.scss";
import { PointerParallaxRoot } from "./PointerParallaxRoot";
import { SmoothScroll } from "./SmoothScroll";

type DemoNoticeContextValue = () => void;

const DemoNoticeContext = createContext<DemoNoticeContextValue>(() => {});

const SCOPE_ALERT =
  "Lumen Field: product UI with live prices in Market Field. Wallet, mint, and on-chain settlement stay inactive until your organization enables them. Open Environment scope on the site for full detail.";

const DIALOG_CLOSE_MS = 300;

export function useDemoNotice() {
  return useContext(DemoNoticeContext);
}

function DemoNoticeGate({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const dialogLockAppliedRef = useRef(false);
  const [dialogMotion, setDialogMotion] = useState<"base" | "enter" | "leave">(
    "base",
  );

  const closeWithAnimation = useCallback(() => {
    const el = dialogRef.current;
    if (!el?.open || closingRef.current) return;
    closingRef.current = true;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setDialogMotion("base");
      el.close();
      closingRef.current = false;
      return;
    }
    setDialogMotion("leave");
    window.setTimeout(() => {
      el.close();
      setDialogMotion("base");
      closingRef.current = false;
    }, DIALOG_CLOSE_MS);
  }, []);

  const releaseScrollLock = useCallback(() => {
    if (!dialogLockAppliedRef.current) return;
    dialogLockAppliedRef.current = false;
    unlockLfScrollSurface();
  }, []);

  const open = useCallback(() => {
    const el = dialogRef.current;
    const show = () => {
      if (typeof HTMLDialogElement === "undefined") {
        window.alert(SCOPE_ALERT);
        return;
      }
      if (!el || typeof el.showModal !== "function") {
        window.alert(SCOPE_ALERT);
        return;
      }

      if (!dialogLockAppliedRef.current) {
        lockLfScrollSurface();
        dialogLockAppliedRef.current = true;
      }

      setDialogMotion("base");
      el.showModal();
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduce) {
        setDialogMotion("enter");
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setDialogMotion("enter");
          });
        });
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(show);
    });
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const onClose = () => {
      releaseScrollLock();
    };

    const onCancel = (e: Event) => {
      e.preventDefault();
      closeWithAnimation();
    };

    el.addEventListener("close", onClose);
    el.addEventListener("cancel", onCancel);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("cancel", onCancel);
      releaseScrollLock();
    };
  }, [releaseScrollLock, closeWithAnimation]);

  return (
    <DemoNoticeContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className={`${styles.dialog} ${dialogMotion === "enter" ? styles.dialogEnter : ""} ${dialogMotion === "leave" ? styles.dialogLeave : ""}`}
        aria-labelledby="demo-notice-title"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeWithAnimation();
          }
        }}
      >
        <div
          className={styles.panel}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 id="demo-notice-title" className={styles.title}>
            Environment scope
          </h2>
          <p className={styles.body}>
            Lumen Field is a coordination suite for membership, treasury
            visibility, and quorum surfaces. What you see is the full product
            interface: navigation, panels, and interactions match a production
            build. The <span className="mono">Market Field</span> pulls live spot
            prices from a public market data feed. Wallet linking, mint flows,
            custody, and on-chain settlement stay{" "}
            <strong>inactive in this experience</strong> until your organization
            connects the underlying systems—they are shown so teams know how
            those layers attach later. No funds move through this screen.
          </p>
          <div className={styles.actions}>
            <PrimaryButton
              type="button"
              onClick={closeWithAnimation}
            >
              Dismiss
            </PrimaryButton>
          </div>
        </div>
      </dialog>
    </DemoNoticeContext.Provider>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PointerParallaxRoot />
      <SmoothScroll>
        <DemoNoticeGate>{children}</DemoNoticeGate>
      </SmoothScroll>
    </>
  );
}
