import styles from "./MarketFieldSkeleton.module.scss";

export function MarketFieldSkeleton() {
  return (
    <section id="market-field" className={styles.section} aria-busy aria-live="polite">
      <div className={styles.intro}>
        <div className={styles.shimmerWide} />
        <div className={styles.shimmerTitle} />
        <div className={styles.shimmerLine} />
        <div className={styles.shimmerLineShort} />
      </div>
      <div className={styles.table}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={styles.row}>
            <div className={styles.shimmerCell} />
            <div className={styles.shimmerCellShort} />
            <div className={styles.shimmerCellShort} />
            <div className={styles.shimmerCellShort} />
            <div className={styles.shimmerCellTiny} />
          </div>
        ))}
      </div>
    </section>
  );
}
