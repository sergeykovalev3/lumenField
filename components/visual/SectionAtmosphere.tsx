import styles from "./SectionAtmosphere.module.scss";

const variantMap = {
  cyan: styles.cyan,
  violet: styles.violet,
  dual: styles.dual,
} as const;

export function SectionAtmosphere({
  variant,
  bleedTop = "default",
  bleedBottom = "default",
}: {
  variant: keyof typeof variantMap;
  bleedTop?: "default" | "tight";
  bleedBottom?: "default" | "tight";
}) {
  return (
    <div
      className={`${styles.root} ${variantMap[variant]} ${bleedTop === "tight" ? styles.bleedTopTight : ""} ${bleedBottom === "tight" ? styles.bleedBottomTight : ""}`}
      data-lf-atmosphere=""
      aria-hidden
    >
      <span className={styles.orbA}>
        <span className={styles.orbBloom} />
      </span>
      <span className={styles.orbB}>
        <span className={styles.orbBloom} />
      </span>
      <span className={styles.shard}>
        <span className={styles.shardBloom} />
      </span>
    </div>
  );
}
