import { SectionAtmosphere } from "@/components/visual/SectionAtmosphere";
import {
  IconBalanceFan,
  IconPulseProposal,
  IconSignalRails,
  IconVaultGlass,
} from "@/components/visual/icons";

import { TreasuryReveal } from "./TreasuryReveal";
import styles from "./TreasurySection.module.scss";

const HEADLINE_WORDS = ["Treasury", "glass,", "hardened."] as const;

export function TreasurySection() {
  return (
    <section id="governance" className={styles.section}>
      <SectionAtmosphere variant="cyan" bleedTop="tight" />
      <TreasuryReveal>
        <div className={styles.shell}>
          <div className={styles.header} data-treasury-intro>
            <p className={styles.overline} data-treasury-overline>
              Governance sheath
            </p>
            <h2 className={styles.headline}>
              {HEADLINE_WORDS.map((word, i) => (
                <span key={`${word}-${i}`} className={styles.headlineWord} data-treasury-word>
                  {word}
                  {i < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>
            <p className={styles.body} data-treasury-lead>
              The numbers below are placeholders that show how Lumen Field would
              narrate liquidity health. Use them to judge the story and layout—not
              as audited financial fact.
            </p>
            <span className={styles.headerDivider} aria-hidden data-treasury-rule />
          </div>
          <div className={styles.grid}>
            <div className={styles.panelLift} data-treasury-card>
              <div className={styles.panel}>
                <div className={styles.metricLead}>
                  <span className={styles.labelGlyph} aria-hidden>
                    <IconVaultGlass className={styles.labelIcon} size={44} />
                  </span>
                  <p className={styles.label}>Illustrative liquid reserves</p>
                </div>
                <p className={styles.value}>$38.4M</p>
                <p className={styles.sub}>
                  Blended stable + L2-native exposure.
                </p>
              </div>
            </div>
            <div className={styles.panelLift} data-treasury-card>
              <div className={styles.panel}>
                <div className={styles.metricLead}>
                  <span className={styles.labelGlyph} aria-hidden>
                    <IconPulseProposal className={styles.labelIcon} size={44} />
                  </span>
                  <p className={styles.label}>Epoch throughput</p>
                </div>
                <p className={styles.value}>126 proposals</p>
                <p className={styles.sub}>Across the last three seasons (sample window).</p>
              </div>
            </div>
            <div className={styles.panelLift} data-treasury-card>
              <div className={styles.panel}>
                <div className={styles.metricLead}>
                  <span className={styles.labelGlyph} aria-hidden>
                    <IconBalanceFan className={styles.labelIcon} size={44} />
                  </span>
                  <p className={styles.label}>Delegate concentration</p>
                </div>
                <p className={styles.value}>Gini 0.31</p>
                <p className={styles.sub}>Designed to flag silent cartels early.</p>
              </div>
            </div>
            <div className={styles.panelWideLift} data-treasury-card>
              <div className={styles.panelWide}>
                <div className={styles.panelWideCopy}>
                  <div className={`${styles.metricLead} ${styles.metricLeadWide}`}>
                    <span className={styles.labelGlyph} aria-hidden>
                      <IconSignalRails className={styles.labelIcon} size={44} />
                    </span>
                    <p className={styles.label}>Quorum moodboard</p>
                  </div>
                  <p className={styles.wideTitle}>Signal vs. noise lane</p>
                  <p className={styles.sub}>
                    Pairing Market Field spot pressure with internal conviction scores keeps
                    conversations honest when volatility spikes.
                  </p>
                </div>
                <div className={styles.sparkWrap} aria-hidden data-lf-decor>
                  <div className={styles.sparkRail}>
                    <span className={styles.spark} />
                    <span className={styles.spark} />
                    <span className={styles.spark} />
                    <span className={styles.spark} />
                    <span className={styles.spark} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TreasuryReveal>
    </section>
  );
}
