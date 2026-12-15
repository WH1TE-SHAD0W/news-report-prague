import React from 'react';
import { SECTION_DIVIDERS } from '@/lib/content';
import { ParallaxProvider } from '@/components/parallax/ParallaxSystem';
import { TopNav } from '@/components/TopNav';
import { HeroCarousel } from '@/components/HeroCarousel';
import { SectionDivider } from '@/components/SectionDivider';
import { StoryCluster } from '@/components/StoryCluster';
import { PullQuoteCarousel } from '@/components/PullQuoteCarousel';
import { VideoAndSlides } from '@/components/VideoAndSlides';
import { InjuredFigurePanel } from '@/components/InjuredFigurePanel';
import { TimelineScrolly } from '@/components/TimelineScrolly';
import { CauseSwipeDeck } from '@/components/CauseSwipeDeck';
import { ComparisonsSection } from '@/components/ComparisonsSection';
import { SourcesSection } from '@/components/SourcesSection';
import { RevealFooter } from '@/components/RevealFooter';

export default function HomePage() {
  const [div1, div2, div3] = SECTION_DIVIDERS;

  return (
    <ParallaxProvider>
      <div className="min-h-screen bg-[#F2F0EC] text-[#121316]">
        <TopNav />

        <main>
          {/* 1. Full-Bleed Hero Slide Carousel (Stitch 04 + 3-layer GSAP parallax) */}
          <HeroCarousel />

          {/* 2. Section Divider I */}
          <SectionDivider
            chapterNumber={div1.chapterNumber}
            sectionName={div1.sectionName}
            subtitle={div1.subtitle}
            image={div1.image}
            imageAlt={div1.imageAlt}
            tone={div1.tone}
          />

          {/* 3. Story + Layered Image-Cluster Carousel */}
          <StoryCluster />

          {/* 4. Pull-Quote Carousel (slower-drifting oversized glyph) */}
          <PullQuoteCarousel />

          {/* 5. Video Reconstructions & Archival Slides */}
          <VideoAndSlides />

          {/* 6. Injured Static Big-Figure Panel (single fade + scale reveal) */}
          <InjuredFigurePanel />

          {/* 2. Section Divider II */}
          <SectionDivider
            chapterNumber={div2.chapterNumber}
            sectionName={div2.sectionName}
            subtitle={div2.subtitle}
            image={div2.image}
            imageAlt={div2.imageAlt}
            tone={div2.tone}
          />

          {/* 7. Timeline Scrollytelling Stage */}
          <TimelineScrolly />

          {/* 8. Cause Swipe-Deck Cards */}
          <CauseSwipeDeck />

          {/* 2. Section Divider III */}
          <SectionDivider
            chapterNumber={div3.chapterNumber}
            sectionName={div3.sectionName}
            subtitle={div3.subtitle}
            image={div3.image}
            imageAlt={div3.imageAlt}
            tone={div3.tone}
          />

          {/* 9. Related Crashes & Spain Comparison Row */}
          <ComparisonsSection />

          {/* 10. Plain Zero-Parallax Sources Archive */}
          <SourcesSection />
        </main>

        {/* 11. Reveal-From-Behind Credit Footer */}
        <RevealFooter />
      </div>
    </ParallaxProvider>
  );
}
