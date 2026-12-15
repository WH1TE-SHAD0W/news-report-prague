'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PULL_QUOTES } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { ParallaxLayer } from '@/components/parallax/ParallaxSystem';

export function PullQuoteCarousel() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const current = PULL_QUOTES[quoteIdx];

  const go = (next: number) => {
    setQuoteIdx(
      ((next % PULL_QUOTES.length) + PULL_QUOTES.length) % PULL_QUOTES.length
    );
  };

  return (
    <section
      aria-label="Inquiry and Testimony Pull Quotes"
      className="mx-auto max-w-[1360px] px-6 py-14 md:px-10 md:py-20"
    >
      <div className="relative border-y border-[rgba(18,19,22,0.14)] py-14 md:py-20">
        {/* Oversized quotation-mark glyph drifting slower than quote text */}
        <ParallaxLayer
          speed={parallaxConfig.pullQuote.glyphSpeed}
          label="pullquote-glyph"
          className="pointer-events-none select-none"
        >
          <span
            aria-hidden="true"
            className="outline-display-ink block font-display leading-none"
            style={{ fontSize: 'clamp(7rem, 16vw, 13rem)', lineHeight: 0.7 }}
          >
            “
          </span>
        </ParallaxLayer>

        <div className="relative z-10 -mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <ParallaxLayer
              speed={parallaxConfig.pullQuote.textOffsetSpeed}
              label="pullquote-text"
            >
              <blockquote className="font-editorial text-2xl italic leading-[1.45] text-[#121316] sm:text-3xl lg:text-[34px]">
                {current.isDirectQuotation
                  ? `“${current.quote}”`
                  : `“...${current.quote}”`}
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64676E]">
                <span className="font-semibold text-[#121316]">
                  {current.attribution}
                </span>
                <span aria-hidden="true">·</span>
                <span>{current.role}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular text-[#1D3A5F]">
                  {current.documentRef}
                </span>
              </div>
            </ParallaxLayer>
          </div>

          <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
            <span className="font-mono-tabular text-xs text-[#64676E]">
              0{quoteIdx + 1} / 0{PULL_QUOTES.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous quote"
                onClick={() => go(quoteIdx - 1)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next quote"
                onClick={() => go(quoteIdx + 1)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
