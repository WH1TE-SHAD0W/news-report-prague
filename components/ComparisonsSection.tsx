'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import {
  COMPARISON_INCIDENTS,
  COMPARISONS_SECTION_COPY,
  EDITORIAL_IMAGES,
} from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { ParallaxLayer } from '@/components/parallax/ParallaxSystem';

type ComparisonLens = 'signalingGap' | 'humanFactor' | 'safetyReform';

export function ComparisonsSection() {
  const [lens, setLens] = useState<ComparisonLens>('signalingGap');

  const lensOptions: { key: ComparisonLens; label: string }[] = [
    { key: 'signalingGap', label: COMPARISONS_SECTION_COPY.lensLabels.signalingGap },
    { key: 'humanFactor', label: COMPARISONS_SECTION_COPY.lensLabels.humanFactor },
    { key: 'safetyReform', label: COMPARISONS_SECTION_COPY.lensLabels.safetyReform },
  ];

  return (
    <section
      id="comparisons"
      aria-labelledby="comparisons-heading"
      className="relative overflow-hidden bg-[#171B21] py-20 text-[#FAF9F6] md:py-28"
    >
      {/* Slowly drifting background plate behind the row */}
      <ParallaxLayer
        speed={parallaxConfig.comparisons.backgroundPlateSpeed}
        label="comparisons-bg-plate"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <div className="relative h-full w-full">
          <Image
            src={EDITORIAL_IMAGES.cityElephantCurve}
            alt=""
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover opacity-18"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,27,33,0.92) 0%, rgba(29,58,95,0.45) 50%, rgba(23,27,33,0.96) 100%)',
            }}
          />
        </div>
      </ParallaxLayer>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Header & Interactive Comparison Lens Switcher */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#FAF9F6]/15 pb-6">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/65">
              {COMPARISONS_SECTION_COPY.kicker}
            </p>
            <h2
              id="comparisons-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#FAF9F6] text-balance sm:text-4xl"
            >
              {COMPARISONS_SECTION_COPY.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Comparison lens"
            className="flex flex-wrap items-center gap-1.5 border border-[#FAF9F6]/20 p-1"
          >
            {lensOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={lens === opt.key}
                onClick={() => setLens(opt.key)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lens === opt.key
                    ? 'bg-[#FAF9F6] text-[#121316]'
                    : 'text-[#FAF9F6]/75 hover:text-[#FAF9F6]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Layered Comparison Grid: 6 incidents at alternating parallax speeds (+/- 0.05) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPARISON_INCIDENTS.map((incident, idx) => {
            const cardSpeed =
              parallaxConfig.comparisons.cardSpeeds[
                idx % parallaxConfig.comparisons.cardSpeeds.length
              ];

            return (
              <ParallaxLayer
                key={incident.id}
                speed={cardSpeed}
                label={`comp-card-${idx + 1}`}
                className="h-full"
              >
                <article
                  className={`flex h-full flex-col justify-between border p-6 transition-colors ${
                    incident.isPrimary || incident.country === 'Spain'
                      ? 'border-[#FAF9F6]/45 bg-[#1D3A5F]/55'
                      : 'border-[#FAF9F6]/18 bg-[#121316]/75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-tabular text-[11px] uppercase tracking-wider text-[#FAF9F6]/65">
                      <span>{incident.country}</span>
                      <span>{incident.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium text-[#FAF9F6]">
                      {incident.name}
                    </h3>

                    <p className="mt-1.5 font-mono-tabular text-xs text-[#FAF9F6]/75">
                      {incident.fatalities}
                    </p>

                    <div className="mt-5 border-t border-[#FAF9F6]/15 pt-4">
                      <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#FAF9F6]/55">
                        {lensOptions.find((o) => o.key === lens)?.label}
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAF9F6]/88">
                        {incident[lens]}
                      </p>
                    </div>
                  </div>

                  {(incident.sourceLinks?.length || incident.sourceUrl) && (
                    <div className="mt-5 flex flex-col gap-1.5 border-t border-[#FAF9F6]/15 pt-3">
                      {incident.sourceLinks ? (
                        incident.sourceLinks.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-1.5 font-mono-tabular text-[11px] text-[#FAF9F6]/80 underline-offset-4 transition-colors hover:text-[#FAF9F6] hover:underline"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        ))
                      ) : (
                        incident.sourceUrl && (
                          <a
                            href={incident.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-1.5 font-mono-tabular text-[11px] text-[#FAF9F6]/80 underline-offset-4 transition-colors hover:text-[#FAF9F6] hover:underline"
                          >
                            <span>{incident.sourceLabel ?? 'Source Reference'}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        )
                      )}
                    </div>
                  )}
                </article>
              </ParallaxLayer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
