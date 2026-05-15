"use client";

import { useDemoNotice } from "@/components/shell/PageFrame";
import { GhostButton, PrimaryButton } from "@/components/ui/buttons";
import { SectionAtmosphere } from "@/components/visual/SectionAtmosphere";
import { IconCouncilHall, IconMailOrbit } from "@/components/visual/icons";

import { CommunityReveal } from "./CommunityReveal";
import styles from "./CommunitySection.module.scss";

const HEADLINE_WORDS = ["Join the", "luminous council."] as const;

const SIGNAL_POINTS = [
  { label: "Scope-first", detail: "Overview separates live data from staged views." },
  { label: "Operational UI", detail: "Full surfaces; custody stays with your custodians." },
  { label: "Optional chain", detail: "On-chain programs connect when your stack is ready." },
] as const;

export function CommunitySection() {
  const demo = useDemoNotice();

  return (
    <section id="signal" className={styles.section}>
      <SectionAtmosphere variant="dual" bleedTop="tight" />
      <CommunityReveal>
        <div className={styles.shell}>
          <div className={styles.cardLift} data-community-card>
            <div className={styles.inner}>
            <div className={styles.innerGlow} aria-hidden data-lf-decor />
            <div className={styles.layout}>
              <div className={styles.copyCol} data-community-copy-col>
                <p className={styles.overline} data-community-overline>
                  Signal hall
                </p>
                <h2 className={styles.headline}>
                  {HEADLINE_WORDS.map((word, i) => (
                    <span key={`${word}-${i}`} className={styles.headlineWord} data-community-word>
                      {word}
                      {i < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
                    </span>
                  ))}
                </h2>
                <p className={styles.body} data-community-lead>
                  Access follows a deliberate onboarding path. Requesting an invite
                  opens the product overview so expectations stay aligned before any
                  wallet step downstream.
                </p>
                <span className={styles.introRule} aria-hidden data-community-rule />
                <div className={styles.actionsLift} data-community-actions>
                  <div className={styles.actions}>
                    <PrimaryButton className={styles.leadAction} onClick={demo}>
                      <IconCouncilHall className={styles.actionIcon} size={20} />
                      <span>Request council invite</span>
                    </PrimaryButton>
                    <GhostButton
                      href="mailto:hello@lumenfield.preview"
                      className={styles.leadAction}
                    >
                      <IconMailOrbit className={styles.actionIcon} size={18} />
                      <span>Email product desk</span>
                    </GhostButton>
                  </div>
                </div>
                <p className={styles.micro}>
                  <span className="mono">hello@lumenfield.preview</span> is a sample
                  inbox—publish your company address when you launch.
                </p>
              </div>
              <aside className={styles.emblemCol} aria-hidden data-community-emblem-col>
                <div className={styles.emblem}>
                  <div className={styles.emblemHero} data-community-emblem>
                    <div className={styles.emblemAura} aria-hidden />
                    <div className={styles.emblemFrame}>
                      <IconCouncilHall className={styles.emblemIcon} size={112} />
                    </div>
                  </div>
                  <ul className={styles.signalList}>
                    {SIGNAL_POINTS.map((item) => (
                      <li key={item.label} className={styles.signalItem} data-community-signal>
                        <span className={`${styles.signalLabel} mono`}>{item.label}</span>
                        <span className={styles.signalDetail}>{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
            </div>
          </div>
        </div>
      </CommunityReveal>
    </section>
  );
}
