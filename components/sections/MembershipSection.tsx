"use client";

import { useDemoNotice } from "@/components/shell/PageFrame";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { SectionAtmosphere } from "@/components/visual/SectionAtmosphere";
import {
  IconKeyCrystal,
  IconOrbitNova,
  IconPrismLayers,
} from "@/components/visual/icons";

import { MembershipReveal } from "./MembershipReveal";
import styles from "./MembershipSection.module.scss";

const HEADLINE_WORDS = ["Keys", "that", "choreograph—not", "gatekeep."] as const;

const tiers = [
  {
    name: "Spectral Invite",
    price: "0.12 ETH",
    blurb:
      "Read-only quorum streams, treasury pulse boards, delegate watchlists—all without signing pressure.",
    depth: ["Public docs", "Delegate graph", "Governance alerts"],
    emphasis: false,
  },
  {
    name: "Prismatic Steward",
    price: "0.28 ETH",
    blurb:
      "Adds weighted voting rehearsals, escrow sketches, and season-based rotation prompts for squads.",
    depth: ["Voting rehearsals", "Epoch calendars", "Disbursement desk views"],
    emphasis: true,
  },
  {
    name: "Nova Curator",
    price: "0.61 ETH",
    blurb:
      "Council seating planners, KPI surfacing layers, crisis playbooks—all rendered as luminous glass.",
    depth: ["Council seating", "KPI overlays", "Crisis response canvas"],
    emphasis: false,
  },
] as const;

const tierVisual = [
  IconKeyCrystal,
  IconPrismLayers,
  IconOrbitNova,
] as const;

export function MembershipSection() {
  const demo = useDemoNotice();

  return (
    <section id="membership" className={styles.section}>
      <SectionAtmosphere variant="violet" bleedTop="tight" />
      <MembershipReveal>
      <div className={styles.shell}>
      <header className={styles.header} data-membership-intro>
        <p className={styles.overline} data-membership-overline>
          Membership strata
        </p>
        <div className={styles.intro}>
          <h2 className={styles.headline}>
            {HEADLINE_WORDS.map((word, i) => (
              <span key={`${word}-${i}`} className={styles.headlineWord} data-membership-word>
                {word}
                {i < HEADLINE_WORDS.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </h2>
          <p className={styles.body} data-membership-lead>
            Each tier raises how much of the coordination workspace you unlock.
            Choosing a path opens the product overview so stakeholders see what is
            active today and what switches on when your organization is ready.
          </p>
        </div>
      </header>
      <div className={styles.deck}>
        {tiers.map((tier, index) => {
          const Mark = tierVisual[index];
          return (
          <div key={tier.name} className={styles.cardLift} data-membership-card>
          <article
            className={tier.emphasis ? styles.cardPrimary : styles.card}
          >
            <div className={styles.cardInner}>
            <div className={styles.cardHero} aria-hidden data-lf-decor>
              <span className={styles.cardIconWrap}>
                <Mark className={styles.tierIcon} size={40} />
              </span>
            </div>
            <div className={styles.cardTop}>
              <h3>{tier.name}</h3>
              <p className={`${styles.eth} mono`}>{tier.price}</p>
              <p className={styles.blurb}>{tier.blurb}</p>
            </div>
            <ul className={`${styles.inclusions} mono`}>
              {tier.depth.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {tier.emphasis ? (
              <PrimaryButton block className={styles.cta} onClick={demo}>
                Explore this tier
              </PrimaryButton>
            ) : (
              <SecondaryButton block tone="neutral" className={styles.cta} onClick={demo}>
                Explore this tier
              </SecondaryButton>
            )}
            </div>
          </article>
          </div>
          );
        })}
      </div>
      </div>
      </MembershipReveal>
    </section>
  );
}
