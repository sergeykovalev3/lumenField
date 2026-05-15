import { IconSealCheck, IconSignalRails } from "@/components/visual/icons";

import { ManifestHeadline } from "./ManifestHeadline";
import { ManifestReveal } from "./ManifestReveal";
import styles from "./ManifestSection.module.scss";

export function ManifestSection() {
  return (
    <section id="manifesto" className={styles.section}>
      <div id="manifest-decor" className={styles.sectionDecor} aria-hidden>
        <span
          className={styles.panelLightLeft}
          data-manifest-light="left"
          data-manifest-decor-glow="left"
        >
          <span className={styles.panelLightLeftInner} aria-hidden />
        </span>
        <span
          className={styles.panelLightRight}
          data-manifest-light="right"
          data-manifest-decor-glow="right"
        >
          <span className={styles.panelLightRightInner} aria-hidden />
        </span>
        <span
          className={styles.panelSquareA}
          data-manifest-decor-square=""
          aria-hidden
        />
        <span
          className={styles.panelSquareB}
          data-manifest-decor-square=""
          aria-hidden
        />
      </div>
      <ManifestReveal wrapperClassName={styles.contentAboveDecor}>
        <div className={styles.shell}>
          <div className={styles.grid}>
            <div className={styles.copy} data-manifest-copy>
              <p className={styles.overline} data-manifest-reveal>
                Manifesto
              </p>
              <ManifestHeadline />
              <p className={styles.body} data-manifest-reveal>
                Lumen Field merges membership passes with choreography tools for
                treasury scouts, delegated voters, and open research councils.
                Liquidity moods can inform—but never overwhelm—capital commitment.
              </p>
              <div className={styles.list}>
                <div className={styles.item} data-manifest-reveal>
                  <div className={styles.itemMark}>
                    <IconSealCheck className={styles.itemIcon} size={32} />
                  </div>
                  <div>
                    <h3 className={styles.itemTitle}>Attested flows</h3>
                    <p className={styles.itemBody}>
                      Every macro transfer surfaces quorum context, dissent notes, and
                      audit-ready trails in one continuous record.
                    </p>
                  </div>
                </div>
                <div className={styles.item} data-manifest-reveal>
                  <div className={styles.itemMark}>
                    <IconSignalRails className={styles.itemIcon} size={32} />
                  </div>
                  <div>
                    <h3 className={styles.itemTitle}>Signal discipline</h3>
                    <p className={styles.itemBody}>
                      Market Field contrasts public spot data with DAO intent. Narrative never
                      replaces price—we keep both on parallel rails.
                    </p>
                  </div>
                </div>
                <div className={styles.item} data-manifest-reveal>
                  <div className={styles.itemMark}>
                    <IconSealCheck className={styles.itemIcon} size={32} />
                  </div>
                  <div>
                    <h3 className={styles.itemTitle}>Shared memory</h3>
                    <p className={styles.itemBody}>
                      Proposal snapshots, rationale updates, and execution receipts stay in one
                      visible thread so new contributors can align in minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <aside
              className={styles.panel}
              data-manifest-panel
              aria-labelledby="panel-title"
            >
              <div className={styles.panelInner}>
                <p className={styles.panelEyebrow} data-manifest-reveal>
                  Operational thesis
                </p>
                <p id="panel-title" className={styles.panelTitle} data-manifest-reveal>
                  Transparency as infrastructure
                </p>
                <p className={styles.panelQuote} data-manifest-reveal>
                  Clarity, pacing, and legibility belong in the same toolkit as
                  policy and risk.
                </p>
                <ul className={`${styles.panelStats} mono`} data-manifest-reveal>
                  <li>
                    <span>Guardian quorum</span>
                    <strong>9 / 14</strong>
                  </li>
                  <li>
                    <span>Epoch cadence</span>
                    <strong>168 hrs</strong>
                  </li>
                  <li>
                    <span>Stress delta</span>
                    <strong>−3.9%</strong>
                  </li>
                </ul>
                <p className={styles.simulatedNote} data-manifest-reveal>
                  Figures shown are illustrative.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </ManifestReveal>
    </section>
  );
}
