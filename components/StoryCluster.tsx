'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STORY_CLUSTERS, STORY_CONTENT } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { ParallaxLayer } from '@/components/parallax/ParallaxSystem';

export function StoryCluster() {
  const [plateIdx, setPlateIdx] = useState(0);
  const activePlate = STORY_CLUSTERS[plateIdx];

  const innerSpeeds = [
    parallaxConfig.storyCluster.frameOneInnerPercent,
    parallaxConfig.storyCluster.frameTwoInnerPercent,
    parallaxConfig.storyCluster.frameThreeInnerPercent,
  ];

  const go = (next: number) => {
    setPlateIdx(
      ((next % STORY_CLUSTERS.length) + STORY_CLUSTERS.length) %
        STORY_CLUSTERS.length
    );
  };

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-16"
    >
      {/* Editorial Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(18,19,22,0.14)] pb-5">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
            {STORY_CONTENT.kicker}
          </p>
          <h2
            id="story-heading"
            className="mt-2 max-w-2xl font-display text-3xl font-medium tracking-tight text-[#121316] text-balance sm:text-4xl"
          >
            {STORY_CONTENT.heading}
          </h2>
        </div>

        <div className="font-mono-tabular text-xs text-[#64676E]">
          <span>{STORY_CONTENT.metaLeft}</span>
          <span className="mx-2">·</span>
          <span>{STORY_CONTENT.metaRight}</span>
        </div>
      </div>

      {/* Asymmetric 2-Column Editorial Layout: Static Narrative + Layered Image-Cluster Carousel */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Static Narrative Prose (body text never moves) */}
        <div className="lg:col-span-6">
          <div className="max-w-prose space-y-8 font-editorial text-[16.5px] leading-[1.78] text-[#121316]">
            {STORY_CONTENT.subSections.map((sub, subIdx) => (
              <div key={sub.id} className="space-y-4">
                <h3 className="font-display text-xl font-medium tracking-tight text-[#1D3A5F]">
                  {sub.subheading}
                </h3>
                {sub.paragraphs.map((para, pIdx) => (
                  <p
                    key={`${sub.id}-${pIdx}`}
                    className={
                      subIdx === 0 && pIdx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:leading-[0.85] first-letter:text-[#1D3A5F]'
                        : ''
                    }
                  >
                    {para.text}
                    {para.sourceRefs && para.sourceRefs.length > 0 && (
                      <span className="ml-1.5 inline-flex flex-wrap gap-1 align-baseline font-mono-tabular text-[11px] text-[#1D3A5F]">
                        {para.sourceRefs.map((refNum) => (
                          <a
                            key={refNum}
                            href={`#source-${refNum}`}
                            className="hover:underline"
                            title={`Jump to Source [${refNum}]`}
                          >
                            [{refNum}]
                          </a>
                        ))}
                      </span>
                    )}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Sticky / Paired Image-Cluster Carousel Collage + Plate Controls */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {/* Primary Wide Frame */}
            <figure className="sm:col-span-12">
              <div className="relative h-[260px] w-full overflow-hidden bg-[#171B21] sm:h-[310px]">
                <ParallaxLayer
                  innerPercent={innerSpeeds[0]}
                  label="cluster-frame-1"
                  className="h-[120%] -top-[10%] w-full"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={activePlate.frames[0].image}
                      alt={activePlate.frames[0].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </ParallaxLayer>
              </div>
              <figcaption className="mt-2 font-editorial text-xs italic text-[#64676E]">
                {activePlate.frames[0].caption}
              </figcaption>
            </figure>

            {/* Secondary Left Frame */}
            <figure className="sm:col-span-7">
              <div className="relative h-[210px] w-full overflow-hidden bg-[#171B21] sm:h-[230px]">
                <ParallaxLayer
                  innerPercent={innerSpeeds[1]}
                  label="cluster-frame-2"
                  className="h-[122%] -top-[11%] w-full"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={activePlate.frames[1].image}
                      alt={activePlate.frames[1].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </ParallaxLayer>
              </div>
              <figcaption className="mt-2 font-editorial text-xs italic text-[#64676E]">
                {activePlate.frames[1].caption}
              </figcaption>
            </figure>

            {/* Tertiary Right Frame */}
            <figure className="sm:col-span-5">
              <div className="relative h-[210px] w-full overflow-hidden bg-[#171B21] sm:h-[230px]">
                <ParallaxLayer
                  innerPercent={innerSpeeds[2]}
                  label="cluster-frame-3"
                  className="h-[118%] -top-[9%] w-full"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={activePlate.frames[2].image}
                      alt={activePlate.frames[2].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 260px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                </ParallaxLayer>
              </div>
              <figcaption className="mt-2 font-editorial text-xs italic text-[#64676E]">
                {activePlate.frames[2].caption}
              </figcaption>
            </figure>
          </div>

          {/* Cluster Selector Controls */}
          <div className="mt-8 border-t border-[rgba(18,19,22,0.14)] pt-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[#1D3A5F]">
                  {activePlate.plateNumber}
                </p>
                <h3 className="mt-1 font-display text-lg font-medium text-[#121316]">
                  {activePlate.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => go(plateIdx - 1)}
                  aria-label="Previous visual cluster"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(plateIdx + 1)}
                  aria-label="Next visual cluster"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#64676E]">
              {activePlate.summary}
            </p>

            {/* Segmented plate selector */}
            <div className="mt-4 flex flex-wrap gap-2">
              {STORY_CLUSTERS.map((plate, idx) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setPlateIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    idx === plateIdx
                      ? 'bg-[#1D3A5F] text-[#FAF9F6]'
                      : 'border border-[rgba(18,19,22,0.18)] text-[#64676E] hover:border-[#121316] hover:text-[#121316]'
                  }`}
                >
                  {plate.plateNumber}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
