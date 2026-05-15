import { SectionAtmosphere } from "@/components/visual/SectionAtmosphere";
import {
  IconCouncilHall,
  IconOrbitNova,
  IconPrismLayers,
  IconSealCheck,
} from "@/components/visual/icons";

import { RoadmapReveal } from "./RoadmapReveal";
import styles from "./RoadmapSection.module.scss";

const HEADLINE_WORDS = ["Season-based", "shipping."] as const;

const milestones = [
  {
    epoch: "Season 01 — Forge",
    focus: "Launch membership rails, luminous audit trail, treasury mock.",
    eta: "Complete",
    state: "complete" as const,
    Icon: IconSealCheck,
  },
  {
    epoch: "Season 02 — Lattice",
    focus: "Delegate graph polish, quorum rehearsal studio, escalation drawer.",
    eta: "Q3",
    state: "live" as const,
    Icon: IconPrismLayers,
  },
  {
    epoch: "Season 03 — Chorus",
    focus: "Multichain treasury mirroring sketches + stress dashboards.",
    eta: "Q4",
    state: "planned" as const,
    Icon: IconOrbitNova,
  },
  {
    epoch: "Season 04 — Meridian",
    focus: "Institutional SLA hooks, audited reporting exports (design spec).",
    eta: "2027",
    state: "planned" as const,
    Icon: IconCouncilHall,
  },
] as const;

export function RoadmapSection() {
  return (
    <section id="roadmap" className={styles.section}>
      <SectionAtmosphere variant="violet" bleedTop="tight" />
      <RoadmapReveal>
        <div className={styles.shell}>
          <div className={styles.intro} data-roadmap-intro>
            <p className={styles.overline} data-roadmap-overline>
              Epoch roadmap
            </p>
            <h2 className={styles.headline}>
              {HEADLINE_WORDS.map((word, i) => (
                <span key={`${word}-${i}`} className={styles.headlineWord} data-roadmap-word>
                  {word}
                  {i < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>
            <p className={styles.body} data-roadmap-lead>
              Seasons bundle narrative, product milestones, and interface bets in
              one rhythm. Dates are directional; the sequence reflects what a
              well-funded team could realistically ship.
            </p>
            <span className={styles.introDivider} aria-hidden data-roadmap-rule />
          </div>
          <div className={styles.timelineTrack} data-roadmap-track>
            <span className={styles.timelineRail} aria-hidden data-roadmap-rail />
            <ol className={styles.timeline}>
              {milestones.map((item) => {
                const Mark = item.Icon;
                return (
                  <li
                    key={item.epoch}
                    className={`${styles.node} ${styles[item.state]}`}
                  >
                    <div className={styles.nodeLift} data-roadmap-card>
                      <div className={styles.nodeShell}>
                        <div className={styles.nodeGlyph} aria-hidden>
                          <Mark className={styles.nodeIcon} size={36} />
                        </div>
                        <div className={styles.nodeBody}>
                          <div className={`${styles.badge} mono`}>{item.eta}</div>
                          <h3 className={styles.epochTitle}>{item.epoch}</h3>
                          <p className={styles.epochBody}>{item.focus}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </RoadmapReveal>
    </section>
  );
}
