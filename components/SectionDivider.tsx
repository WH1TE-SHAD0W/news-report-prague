'use client';

import React from 'react';
import Image from 'next/image';
import type { MediaImage } from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { ParallaxLayer } from '@/components/parallax/ParallaxSystem';

interface SectionDividerProps {
  chapterNumber: string;
  sectionName: string;
  subtitle: string;
  image?: MediaImage;
  imageAlt?: string;
  tone?: 'slate' | 'navy';
}

/**
 * Full-bleed section divider band:
 * - Background image or color field drifts vertically (speed: -0.18)
 * - Oversized section name in outline type moves horizontally in the opposite direction (~12%)
 */
export function SectionDivider({
  chapterNumber,
  sectionName,
  subtitle,
  image,
  imageAlt = '',
  tone = 'slate',
}: SectionDividerProps) {
  const bgClass = tone === 'navy' ? 'bg-[#1D3A5F]' : 'bg-[#171B21]';

  return (
    <div
      aria-label={`Chapter ${chapterNumber}: ${sectionName}`}
      className={`relative my-16 w-full overflow-hidden ${bgClass} py-16 text-[#FAF9F6] sm:py-24`}
    >
      {/* Vertical drifting background image / field */}
      <ParallaxLayer
        speed={parallaxConfig.sectionDivider.backgroundSpeed}
        label={`divider-bg-${chapterNumber}`}
        className="absolute inset-0 h-full w-full"
      >
        {image ? (
          <div className="relative h-full w-full">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-30"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  tone === 'navy'
                    ? 'linear-gradient(180deg, rgba(29,58,95,0.65) 0%, rgba(18,19,22,0.85) 100%)'
                    : 'linear-gradient(180deg, rgba(23,27,33,0.6) 0%, rgba(18,19,22,0.9) 100%)',
              }}
            />
          </div>
        ) : (
          <div
            className="h-full w-full opacity-90"
            style={{
              background:
                'radial-gradient(circle at 22% 40%, rgba(250,249,246,0.08), transparent 60%)',
            }}
          />
        )}
      </ParallaxLayer>

      {/* Hairline metadata header */}
      <div className="relative z-10 mx-auto mb-6 flex max-w-[1360px] items-center justify-between px-6 md:px-10">
        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#FAF9F6]/70">
          Section {chapterNumber}
        </span>
        <span className="text-[11px] uppercase tracking-[0.1em] text-[#FAF9F6]/70">
          {subtitle}
        </span>
      </div>

      {/* Horizontal opposite-drifting oversized outline display name */}
      <div className="relative z-10 overflow-hidden py-2">
        <ParallaxLayer
          horizontalPercent={parallaxConfig.sectionDivider.horizontalTitlePercent}
          label={`divider-title-${chapterNumber}`}
        >
          <p
            className="outline-display whitespace-nowrap text-center font-display font-medium tracking-[-0.03em] select-none"
            style={{
              fontSize: 'clamp(3.25rem, 10vw, 8.5rem)',
              lineHeight: 0.92,
            }}
          >
            {sectionName}
          </p>
        </ParallaxLayer>
      </div>
    </div>
  );
}
