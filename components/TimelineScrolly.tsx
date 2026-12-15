'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_SECTION_COPY, TIMELINE_STEPS } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { useParallaxContext } from '@/components/parallax/ParallaxSystem';

export function TimelineScrolly() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const stageVisualRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { reducedMotion, debugMode } = useParallaxContext();

  const totalSteps = TIMELINE_STEPS.length;
  const currentStep = TIMELINE_STEPS[activeStep] ?? TIMELINE_STEPS[0];

  useEffect(() => {
    const section = sectionRef.current;
    const progressEl = progressBarRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (progressEl) {
        gsap.set(progressEl, { scaleX: 1 });
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Scrubbed thin progress line across timeline scroll
      if (progressEl) {
        gsap.fromTo(
          progressEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 25%',
              end: 'bottom 75%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Track active step as user scrolls through steps
      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;
        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [reducedMotion, totalSteps]);

  // Subtle shift within the pinned frame when active step changes
  useEffect(() => {
    const visual = stageVisualRef.current;
    if (!visual || reducedMotion) return;

    const mid = (totalSteps - 1) / 2;
    const shiftPercent =
      (activeStep - mid) * (parallaxConfig.timeline.stageImageShiftPercent / 2);

    gsap.to(visual, {
      yPercent: -shiftPercent,
      duration: 0.55,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [activeStep, reducedMotion, totalSteps]);

  const scrollToStep = (idx: number) => {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  // Dynamic marker placement along the schematic viaduct curve for any step count
  const progressRatio = totalSteps > 1 ? activeStep / (totalSteps - 1) : 0;
  const markerX = 60 + progressRatio * 480;
  const markerY = progressRatio < 0.55 ? 95 : 95 + (progressRatio - 0.55) * 105;

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-16"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(18,19,22,0.14)] pb-5">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
            {TIMELINE_SECTION_COPY.kicker}
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-display text-3xl font-medium tracking-tight text-[#121316] sm:text-4xl"
          >
            {TIMELINE_SECTION_COPY.heading}
          </h2>
        </div>

        <span className="font-mono-tabular text-xs text-[#64676E]">
          {TIMELINE_SECTION_COPY.rangeLabel}
        </span>
      </div>

      {/* Main Scrollytelling Layout (Plain static stack under reducedMotion) */}
      <div
        className={`grid grid-cols-1 gap-10 ${
          reducedMotion ? '' : 'md:grid-cols-12 md:items-start'
        }`}
      >
        {/* Pinned / Sticky Stage */}
        <div
          className={
            reducedMotion
              ? 'w-full'
              : 'sticky top-16 z-20 md:col-span-6 lg:col-span-7 md:top-24'
          }
        >
          <div className="relative overflow-hidden border border-[rgba(18,19,22,0.18)] bg-[#171B21] text-[#FAF9F6]">
            {/* Thin progress line scrubbed with scroll */}
            <div className="h-[3px] w-full bg-[#FAF9F6]/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#FAF9F6]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            {debugMode && (
              <span className="pointer-events-none absolute left-3 top-4 z-30 border border-[#FAF9F6]/30 bg-[#121316]/90 px-2 py-0.5 font-mono-tabular text-[10px] tracking-wider text-[#FAF9F6]">
                pinned-stage · steps: {totalSteps} · innerShift:{' '}
                {parallaxConfig.timeline.stageImageShiftPercent}%
              </span>
            )}

            {/* Cross-fading Stage Image with subtle inner shift */}
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[360px] lg:h-[420px]">
              <div
                ref={stageVisualRef}
                className="relative -top-[8%] h-[116%] w-full will-change-transform"
              >
                {TIMELINE_STEPS.map((step, idx) => (
                  <div
                    key={step.id}
                    aria-hidden={idx !== activeStep}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      idx === activeStep ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 720px"
                      referrerPolicy="no-referrer"
                      className="object-cover opacity-55"
                    />
                  </div>
                ))}
              </div>

              {/* Scrim & Vector Telemetry Overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(23,27,33,0.4) 0%, rgba(18,19,22,0.92) 100%)',
                }}
              />

              {/* Architectural Track & Viaduct Schematic */}
              <svg
                viewBox="0 0 600 180"
                className="pointer-events-none absolute inset-x-0 bottom-20 h-32 w-full px-6 opacity-85"
                aria-hidden="true"
              >
                <line
                  x1="30"
                  y1="120"
                  x2="570"
                  y2="120"
                  stroke="rgba(250,249,246,0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 30 95 L 330 95 C 410 95, 470 118, 560 145"
                  fill="none"
                  stroke="#FAF9F6"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <text
                  x="30"
                  y="66"
                  fill="rgba(250,249,246,0.72)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {TIMELINE_SECTION_COPY.schematicTopLeft}
                </text>
                <text
                  x="375"
                  y="78"
                  fill="rgba(250,249,246,0.72)"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {TIMELINE_SECTION_COPY.schematicTopRight}
                </text>
                <circle cx={markerX} cy={markerY} r="6" fill="#FAF9F6" />
                <circle
                  cx={markerX}
                  cy={markerY}
                  r="13"
                  fill="none"
                  stroke="#FAF9F6"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
              </svg>

              {/* Stage Telemetry Readout */}
              <div className="absolute inset-x-6 bottom-5 z-10 flex flex-wrap items-end justify-between gap-4 border-t border-[#FAF9F6]/20 pt-3">
                <div>
                  <span className="block font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    {currentStep.kilometer}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-medium text-[#FAF9F6] sm:text-2xl">
                    {currentStep.title}
                  </span>
                </div>

                <div className="text-right font-mono-tabular">
                  <span className="block text-[11px] text-[#FAF9F6]/65">
                    {currentStep.time}
                  </span>
                  <span className="block text-base font-medium text-[#FAF9F6] sm:text-lg">
                    {currentStep.speed}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#FAF9F6]/15 bg-[#121316] px-6 py-3 text-xs text-[#FAF9F6]/75">
              <span className="font-mono-tabular uppercase tracking-wider text-[#FAF9F6]/50">
                System State:
              </span>{' '}
              <span>{currentStep.systemState}</span>
            </div>
          </div>
        </div>

        {/* Scrolling Chronological Steps */}
        <div
          className={`space-y-6 ${
            reducedMotion ? 'mt-8' : 'md:col-span-6 lg:col-span-5'
          }`}
        >
          {TIMELINE_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={step.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => scrollToStep(idx)}
                className={`block w-full border p-6 text-left transition-colors duration-200 ${
                  isActive
                    ? 'border-[#1D3A5F] bg-[#FAF9F6]'
                    : 'border-[rgba(18,19,22,0.14)] bg-transparent hover:border-[rgba(18,19,22,0.35)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 font-mono-tabular text-xs">
                  <span
                    className={
                      isActive ? 'font-semibold text-[#1D3A5F]' : 'text-[#64676E]'
                    }
                  >
                    {step.time}
                  </span>
                  <span className="text-[#64676E]">{step.speed}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-medium text-[#121316]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#64676E]">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
