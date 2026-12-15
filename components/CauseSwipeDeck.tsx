'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CAUSE_CARDS, CAUSE_SECTION_COPY } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { useParallaxContext } from '@/components/parallax/ParallaxSystem';

/**
 * Section 8: Cause — interactive swipe-deck cards.
 * Cards rise with a small staggered vertical offset as the section enters, and settle to rest.
 */
export function CauseSwipeDeck() {
  const [activeCard, setActiveCard] = useState(0);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const dragStartX = useRef<number | null>(null);
  const { reducedMotion } = useParallaxContext();

  const total = CAUSE_CARDS.length;

  const go = (next: number) => {
    setActiveCard(((next % total) + total) % total);
  };

  useEffect(() => {
    const container = deckRef.current;
    const targets = cardEls.current.filter(Boolean) as HTMLDivElement[];
    if (!container || targets.length === 0) return;

    if (reducedMotion) {
      gsap.set(targets, { y: 0, opacity: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          y: parallaxConfig.causeDeck.staggerVerticalOffsetPx,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: parallaxConfig.causeDeck.staggerDelaySec,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, deckRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) go(activeCard + 1);
      else go(activeCard - 1);
    }
  };

  const current = CAUSE_CARDS[activeCard];

  return (
    <section
      id="cause"
      aria-labelledby="cause-heading"
      className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-16"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(18,19,22,0.14)] pb-5">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
            {CAUSE_SECTION_COPY.kicker}
          </p>
          <h2
            id="cause-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-[#121316] sm:text-4xl"
          >
            {CAUSE_SECTION_COPY.heading}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs text-[#64676E]">
            Swipe or step through findings · 0{activeCard + 1} / 0{total}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous cause card"
              onClick={() => go(activeCard - 1)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next cause card"
              onClick={() => go(activeCard + 1)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Swipe-Deck + Staggered Grid */}
      <div ref={deckRef} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Active Swipeable Spotlight Card */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="cursor-grab select-none border border-[#121316] bg-[#171B21] p-7 text-[#FAF9F6] active:cursor-grabbing sm:p-10 lg:col-span-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FAF9F6]/15 pb-4 text-xs font-mono-tabular text-[#FAF9F6]/70">
            <span>
              STATEMENT {current.number} · {current.category}
            </span>
            <span className="border border-[#FAF9F6]/35 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#FAF9F6]">
              {current.status}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-[#FAF9F6] sm:text-3xl">
            {current.title}
          </h3>

          <p className="mt-4 font-editorial text-lg leading-relaxed text-[#FAF9F6]/88">
            {current.summary}
          </p>

          <div className="mt-7 space-y-4 border-t border-[#FAF9F6]/15 pt-5 text-sm leading-relaxed">
            <div>
              <span className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#FAF9F6]/55">
                System Detail
              </span>
              <p className="mt-1 text-[#FAF9F6]/80">{current.technicalDetail}</p>
            </div>
            <div>
              <span className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#FAF9F6]/55">
                Stated Follow-Up
              </span>
              <p className="mt-1 text-[#FAF9F6]/80">{current.reformOutcome}</p>
            </div>
          </div>
        </div>

        {/* Staggered Deck Index Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {CAUSE_CARDS.map((card, idx) => {
            const isSelected = idx === activeCard;
            return (
              <div
                key={card.id}
                ref={(el) => {
                  cardEls.current[idx] = el;
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`flex h-full w-full flex-col justify-between border p-5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1D3A5F] bg-[#FAF9F6]'
                      : 'border-[rgba(18,19,22,0.14)] bg-transparent hover:border-[rgba(18,19,22,0.4)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-tabular text-xs text-[#64676E]">
                      <span>
                        {card.number} · {card.category}
                      </span>
                      <span
                        className={`border px-1.5 py-0.5 text-[10px] uppercase tracking-wider ${
                          card.status === 'Confirmed'
                            ? 'border-[#1D3A5F]/40 text-[#1D3A5F]'
                            : 'border-[rgba(18,19,22,0.25)] text-[#64676E]'
                        }`}
                      >
                        {card.status}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-medium text-[#121316]">
                      {card.title}
                    </h4>
                  </div>

                  <span
                    className={`mt-5 inline-block font-mono-tabular text-[11px] uppercase tracking-wider ${
                      isSelected ? 'text-[#1D3A5F] font-semibold' : 'text-[#64676E]'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Inspect →'}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
