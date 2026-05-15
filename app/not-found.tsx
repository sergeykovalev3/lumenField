import type { Metadata } from "next";

import { GhostButton } from "@/components/ui/buttons";

import styles from "./not-found.module.scss";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.glow} aria-hidden />
      <main className={styles.main}>
        <span className={styles.rule} aria-hidden />
        <p className={`${styles.code} mono`}>404</p>
        <h1 className={styles.headline}>This path is not wired</h1>
        <p className={styles.lead}>
          The address does not resolve to anything in Lumen Field. Return to the
          main surface to continue.
        </p>
        <div className={styles.action}>
          <GhostButton href="/" size="md">
            Back to home
          </GhostButton>
        </div>
      </main>
    </div>
  );
}
