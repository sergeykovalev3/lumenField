"use client";

import { useEffect } from "react";

import { GhostButton, SecondaryButton } from "@/components/ui/buttons";

import notFoundStyles from "./not-found.module.scss";
import styles from "./error.module.scss";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    document.title = "Something went wrong · Lumen Field";
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <div className={notFoundStyles.page}>
      <div className={notFoundStyles.glow} aria-hidden />
      <main className={notFoundStyles.main}>
        <span className={notFoundStyles.rule} aria-hidden />
        <p className={`${notFoundStyles.code} mono`}>ERROR</p>
        <h1 className={notFoundStyles.headline}>Something interrupted this surface</h1>
        <p className={notFoundStyles.lead}>
          The interface hit an unexpected fault. Try reloading this view, or go
          back to the main surface if the problem persists.
        </p>
        <div className={`${notFoundStyles.action} ${styles.actions}`}>
          <SecondaryButton type="button" size="md" onClick={reset}>
            Try again
          </SecondaryButton>
          <GhostButton href="/" size="md">
            Back to home
          </GhostButton>
        </div>
      </main>
    </div>
  );
}
