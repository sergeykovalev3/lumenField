import { Suspense } from "react";

import { Header } from "@/components/header/Header";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { PageFrame } from "@/components/shell/PageFrame";
import { RevealOnScroll } from "@/components/shell/RevealOnScroll";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestSection } from "@/components/sections/ManifestSection";
import { MembershipSection } from "@/components/sections/MembershipSection";
import { TreasurySection } from "@/components/sections/TreasurySection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { MarketField } from "@/components/sections/MarketField";
import { MarketFieldSkeleton } from "@/components/sections/MarketFieldSkeleton";

export default function HomePage() {
  return (
    <PageFrame>
      <Header />
      <main>
        <HeroSection />
        <RevealOnScroll>
          <ManifestSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <MembershipSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <TreasurySection />
        </RevealOnScroll>
        <RevealOnScroll>
          <RoadmapSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <CommunitySection />
        </RevealOnScroll>
        <RevealOnScroll>
          <Suspense fallback={<MarketFieldSkeleton />}>
            <MarketField />
          </Suspense>
        </RevealOnScroll>
      </main>
      <SiteFooter />
    </PageFrame>
  );
}
