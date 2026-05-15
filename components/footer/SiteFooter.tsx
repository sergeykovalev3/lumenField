import styles from "./SiteFooter.module.scss";

const exploreLinks = [
  { href: "#top", label: "Hero" },
  { href: "#manifesto", label: "Mission" },
  { href: "#membership", label: "Membership" },
  { href: "#governance", label: "Treasury" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#signal", label: "Council" },
  { href: "#market-field", label: "Market data" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.shell}>
        <div className={styles.topBar} aria-hidden />
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#top" className={styles.logo}>
              Lumen<span className={styles.logoAccent}> Field</span>
            </a>
            <p className={styles.tagline}>
              Membership, treasury, and roadmap in one coordinated story—Market
              Field adds live context where noted; wallets and on-chain settlement
              connect when your workspace is fully enabled.
            </p>
          </div>
          <nav className={styles.navBlock} aria-label="On-page navigation">
            <p className={styles.navTitle}>Explore</p>
            <ul className={styles.linkList}>
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <a className={styles.footerLink} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.metaBlock}>
            <p className={styles.navTitle}>Contact</p>
            <a
              href="mailto:hello@lumenfield.preview"
              className={`${styles.contactLink} mono`}
            >
              hello@lumenfield.preview
            </a>
            <p className={styles.metaNote}>
              Sample inbox for this experience—use your organization’s address
              when you go live.
            </p>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={`${styles.legal} mono`}>
            © {year} Lumen Field. This experience does not custody assets, execute
            trades, or settle on-chain unless you connect external systems on
            purpose.
          </p>
          <a href="#top" className={styles.backToTop}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
