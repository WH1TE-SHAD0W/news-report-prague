'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_CHROME, HERO_SLIDES } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import {
  ParallaxLayer,
  useParallaxContext,
} from '@/components/parallax/ParallaxSystem';

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { reducedMotion } = useParallaxContext();

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, total]);

  return (
    <section
      id="top"
      aria-label="Investigative Report Hero Carousel"
      className="mx-auto max-w-[1360px] px-4 pt-6 pb-10 sm:px-6 md:px-10 md:pt-8"
    >
      {/* Full-bleed dark slate slide frame faithful to Stitch 04 */}
      <div
        className="group relative h-[520px] w-full overflow-hidden bg-[#171B21] text-[#FAF9F6] sm:h-[580px] lg:h-[640px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* LAYER 1: Background image + gradient scrim + architectural SVG lines (drifts slowly down + scales 1.0 -> 1.1) */}
        <ParallaxLayer
          speed={parallaxConfig.hero.backgroundSpeed}
          scaleFrom={parallaxConfig.hero.backgroundScaleFrom}
          scaleTo={parallaxConfig.hero.backgroundScaleTo}
          label="hero-bg"
          className="absolute inset-0 h-full w-full"
        >
          <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.012]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeIndex}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, 1360px"
                  referrerPolicy="no-referrer"
                  className="object-cover opacity-55"
                />
              </div>
            ))}

            {/* Measured contrast scrim + architectural survey SVG overlay from Stitch 04 */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(29, 58, 95, 0.58) 0%, rgba(18, 19, 22, 0.88) 100%)',
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
              viewBox="0 0 960 410"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="290"
                x2="960"
                y2="210"
                stroke="#FAF9F6"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="315"
                x2="960"
                y2="235"
                stroke="#FAF9F6"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <rect
                x="610"
                y="70"
                width="240"
                height="270"
                fill="#FAF9F6"
                fillOpacity="0.04"
                stroke="#FAF9F6"
                strokeOpacity="0.1"
              />
            </svg>
          </div>
        </ParallaxLayer>

        {/* LAYER 3 (Fixed Top Chrome): Thin top progress bars */}
        <div
          className="absolute top-5 left-5 right-5 z-20 grid gap-2 sm:left-7 sm:right-7"
          style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          role="tablist"
          aria-label="Hero slides"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}: ${slide.headline}`}
              onClick={() => goTo(idx)}
              className={`p-seg focus-visible:outline-1 focus-visible:outline-[#FAF9F6] ${
                idx === activeIndex ? 'is-active' : ''
              }`}
            >
              <span className="p-line" />
            </button>
          ))}
        </div>

        {/* LAYER 3 (Fixed Top Metadata): Label & tabular slide counter */}
        <div className="absolute top-12 left-5 right-5 z-20 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/75 sm:left-7 sm:right-7">
          <span className="truncate">{activeSlide.label}</span>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
              className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-[#FAF9F6]/70 transition-colors hover:text-[#FAF9F6]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3 w-3" />
                  <span>Paused</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Auto</span>
                </>
              )}
            </button>
            <span className="font-mono-tabular text-[#FAF9F6]">
              {activeSlide.indexLabel}
            </span>
          </div>
        </div>

        {/* LAYER 2: Oversized outline heading moving at parallax speed +0.15 */}
        <div className="pointer-events-none absolute inset-x-5 bottom-[112px] z-10 sm:inset-x-7 sm:bottom-[104px]">
          <ParallaxLayer
            speed={parallaxConfig.hero.outlineTitleSpeed}
            label="hero-outline-title"
          >
            <p className="mb-2 max-w-lg font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/70">
              {activeSlide.telemetryNote}
            </p>
            <h1
              className="outline-display font-display font-medium select-none tracking-[-0.03em]"
              style={{
                fontSize: 'clamp(2.9rem, 9.2vw, 7.6rem)',
                lineHeight: 0.9,
              }}
            >
              {activeSlide.headline}
            </h1>
          </ParallaxLayer>
        </div>

        {/* LAYER 3 (Fixed Bottom Bar): Caption, scroll cue, and square arrow controls */}
        <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF9F6]/20 pt-3 sm:left-7 sm:right-7">
          <p className="max-w-2xl text-xs leading-relaxed text-[#FAF9F6]/85 sm:text-[13px]">
            {activeSlide.caption}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#story"
              className="hidden md:inline-flex items-center gap-1.5 border border-[#FAF9F6]/20 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[#FAF9F6]/75 transition-colors hover:border-[#FAF9F6]/60 hover:text-[#FAF9F6]"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3 w-3" />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => goTo(activeIndex - 1)}
                className="inline-flex h-8 w-9 items-center justify-center border border-[#FAF9F6]/30 bg-transparent text-[#FAF9F6] transition-colors duration-150 hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 active:border-[#1D3A5F] active:bg-[#1D3A5F]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => goTo(activeIndex + 1)}
                className="inline-flex h-8 w-9 items-center justify-center border border-[#FAF9F6]/30 bg-transparent text-[#FAF9F6] transition-colors duration-150 hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10 active:border-[#1D3A5F] active:bg-[#1D3A5F]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Extract label bar directly matching Stitch 04 specification */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(18,19,22,0.14)] pt-2.5 text-[11px] uppercase tracking-[0.06em] text-[#64676E]">
        <span>
          <strong className="font-semibold text-[#121316]">
            {HERO_CHROME.extractTitle}
          </strong>
          <span className="mx-2 text-[#64676E]/50">·</span>
          <span>{HERO_CHROME.extractDate}</span>
        </span>
        <span className="font-mono-tabular">
          {activeSlide.indexLabel} · {HERO_CHROME.extractRightSuffix}
        </span>
      </div>
    </section>
  );
}
