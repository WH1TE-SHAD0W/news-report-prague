'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { FOOTER_CONTENT, SITE_META, TOOLS_USED } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { useParallaxContext } from '@/components/parallax/ParallaxSystem';

/**
 * Section 11: Footer — credit block slides up and reveals from beneath the previous section.
 * Disabled cleanly under prefers-reduced-motion or narrow mobile viewports.
 */
export function RevealFooter() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion, isMobile, debugMode, toggleDebug } =
    useParallaxContext();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    if (reducedMotion || isMobile) {
      gsap.set(inner, { clearProps: 'transform,opacity' });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        {
          yPercent: -parallaxConfig.footer.revealOffsetPercent,
          opacity: 0.72,
          force3D: true,
        },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  return (
    <footer
      ref={wrapperRef}
      aria-label="Investigative Report Credits"
      className="relative z-0 overflow-hidden bg-[#171B21] text-[#FAF9F6]"
    >
      <div
        ref={innerRef}
        className="mx-auto max-w-[1360px] px-6 py-16 will-change-transform md:px-10 md:py-20"
      >
        {debugMode && (
          <div className="mb-6 inline-block border border-[#FAF9F6]/30 bg-[#121316] px-2.5 py-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[#FAF9F6]">
            footer-reveal · yPercent: -
            {parallaxConfig.footer.revealOffsetPercent}% → 0%
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF9F6]/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-tight text-[#FAF9F6]">
              {FOOTER_CONTENT.title}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF9F6]/70">
              {FOOTER_CONTENT.summary}
            </p>
            <p className="mt-3 max-w-md text-xs italic text-[#FAF9F6]/55">
              {FOOTER_CONTENT.notice}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-xs md:col-span-7 lg:grid-cols-4">
            <div>
              <p className="font-mono-tabular uppercase tracking-widest text-[#FAF9F6]/50">
                Sections
              </p>
              <ul className="mt-3 space-y-2 text-[#FAF9F6]/80">
                {SITE_META.navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-tabular uppercase tracking-widest text-[#FAF9F6]/50">
                {FOOTER_CONTENT.creditsHeading}
              </p>
              <ul className="mt-3 space-y-2 text-[#FAF9F6]/80">
                {FOOTER_CONTENT.creditsList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-tabular uppercase tracking-widest text-[#FAF9F6]/50">
                Tools Used
              </p>
              <ul className="mt-3 space-y-2 text-[#FAF9F6]/80">
                {TOOLS_USED.map((tool) => (
                  <li key={tool.id}>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white hover:underline"
                    >
                      <span>{tool.name}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-tabular uppercase tracking-widest text-[#FAF9F6]/50">
                Reader Tools
              </p>
              <div className="mt-3 space-y-2">
                <button
                  type="button"
                  onClick={toggleDebug}
                  className="border border-[#FAF9F6]/25 px-3 py-1.5 font-mono-tabular text-[11px] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6]/10"
                >
                  {debugMode ? 'Hide Labels (P)' : 'Parallax Labels (P)'}
                </button>
                <p className="text-[11px] leading-relaxed text-[#FAF9F6]/55">
                  Press P to inspect layer speeds.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tabular uppercase tracking-wider text-[#FAF9F6]/55">
          <span>{FOOTER_CONTENT.bottomLeft}</span>
          <span>{FOOTER_CONTENT.bottomRight}</span>
        </div>
      </div>
    </footer>
  );
}
