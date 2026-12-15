'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { INJURED_PANEL } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { useParallaxContext } from '@/components/parallax/ParallaxSystem';

/**
 * Section 6: Injured — static big-figure panel only.
 * The numeral fades and scales in once (opacity 0 -> 1, scale 0.96 -> 1). No parallax.
 */
export function InjuredFigurePanel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const figureRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useParallaxContext();

  useEffect(() => {
    const el = figureRef.current;
    const trigger = containerRef.current;
    if (!el || !trigger) return;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, scale: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          scale: parallaxConfig.injuredFigure.scaleFrom,
        },
        {
          opacity: 1,
          scale: parallaxConfig.injuredFigure.scaleTo,
          duration: parallaxConfig.injuredFigure.durationSec,
          ease: 'power2.out',
          scrollTrigger: {
            trigger,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      aria-labelledby="injured-heading"
      className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-16"
    >
      <div
        ref={containerRef}
        className="border border-[rgba(18,19,22,0.14)] bg-[#FAF9F6] px-6 py-12 sm:px-12 sm:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
              {INJURED_PANEL.kicker}
            </p>
            <h2
              id="injured-heading"
              className="mt-3 font-display text-3xl font-medium tracking-tight text-[#121316] text-balance sm:text-4xl"
            >
              {INJURED_PANEL.heading}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#64676E]">
              {INJURED_PANEL.description}
            </p>
            {INJURED_PANEL.references && INJURED_PANEL.references.length > 0 && (
              <div className="mt-4 flex flex-col gap-1.5">
                {INJURED_PANEL.references.map((ref) => (
                  <a
                    key={ref.url}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 font-mono-tabular text-[11px] text-[#1D3A5F] underline-offset-4 hover:underline"
                  >
                    <span>{ref.label}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Static big-figure numeral with single fade + scale reveal */}
          <div
            ref={figureRef}
            className="grid grid-cols-2 gap-8 border-t border-[rgba(18,19,22,0.14)] pt-8 sm:grid-cols-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            {INJURED_PANEL.stats.map((stat) => (
              <div key={stat.label}>
                <span
                  className={`block font-display text-4xl font-medium tracking-tight font-mono-tabular sm:text-5xl ${
                    stat.accent ? 'text-[#1D3A5F]' : 'text-[#121316]'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="mt-2 block text-xs uppercase tracking-[0.08em] text-[#64676E]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
