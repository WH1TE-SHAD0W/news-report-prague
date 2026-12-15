'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Play,
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import {
  ARCHIVAL_SLIDES,
  SCENE_VIDEOS,
  VIDEO_BRIEFS,
  VIDEO_SECTION_COPY,
  type VideoBrief,
} from '@/lib/content';
import { parallaxConfig } from '@/lib/parallax.config';
import { ParallaxLayer } from '@/components/parallax/ParallaxSystem';

export function VideoAndSlides() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoBrief | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const handlePlay = (video: VideoBrief) => {
    if (video.youtubeId) {
      setPlayingId(video.id);
    } else {
      setActiveVideo(video);
      setActiveStepIdx(0);
    }
  };

  return (
    <section
      aria-labelledby="archive-media-heading"
      className="mx-auto max-w-[1360px] px-6 py-10 md:px-10 md:py-16"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(18,19,22,0.14)] pb-4">
        <div>
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
            {VIDEO_SECTION_COPY.kicker}
          </p>
          <h2
            id="archive-media-heading"
            className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#121316] sm:text-3xl"
          >
            {VIDEO_SECTION_COPY.heading}
          </h2>
        </div>

        <span className="font-mono-tabular text-xs text-[#64676E]">
          {VIDEO_BRIEFS.length + SCENE_VIDEOS.length} Videos ·{' '}
          {ARCHIVAL_SLIDES.length} Visual Slots
        </span>
      </div>

      {/* Video Player / Parallax Thumbnail Grid */}
      <div
        className={`grid grid-cols-1 gap-8 ${
          VIDEO_BRIEFS.length > 1 ? 'md:grid-cols-2' : ''
        }`}
      >
        {VIDEO_BRIEFS.map((video, idx) => {
          const isPlayingInline = playingId === video.id && video.youtubeId;

          return (
            <article key={video.id} className="group">
              {isPlayingInline ? (
                <div className="relative aspect-video w-full overflow-hidden border border-[rgba(18,19,22,0.2)] bg-[#121316]">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                  <button
                    type="button"
                    onClick={() => setPlayingId(null)}
                    aria-label="Close inline video player"
                    className="absolute right-3 top-3 z-20 inline-flex h-8 w-8 items-center justify-center border border-[#FAF9F6]/30 bg-[#121316]/85 text-[#FAF9F6] transition-colors hover:bg-[#1D3A5F]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="relative h-[300px] w-full overflow-hidden bg-[#171B21] sm:h-[420px]">
                  <ParallaxLayer
                    innerPercent={
                      parallaxConfig.videoAndSlides.thumbnailInnerPercent
                    }
                    label={`video-thumb-${idx + 1}`}
                    className="h-[118%] -top-[9%] w-full"
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={video.image}
                        alt={video.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 1280px"
                        referrerPolicy="no-referrer"
                        className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(18,19,22,0.18) 0%, rgba(18,19,22,0.82) 100%)',
                        }}
                      />
                    </div>
                  </ParallaxLayer>

                  <button
                    type="button"
                    onClick={() => handlePlay(video)}
                    className="absolute inset-0 z-10 flex flex-col justify-between p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FAF9F6]"
                  >
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/80">
                      <span>{video.category}</span>
                      <span className="font-mono-tabular">{video.duration}</span>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <h3 className="max-w-2xl font-display text-xl font-medium text-[#FAF9F6] sm:text-3xl">
                        {video.title}
                      </h3>
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#FAF9F6]/50 bg-[#121316]/70 text-[#FAF9F6] transition-colors group-hover:border-[#FAF9F6] group-hover:bg-[#1D3A5F]">
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                    </div>
                  </button>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <p className="max-w-3xl text-sm leading-relaxed text-[#64676E]">
                  {video.summary}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVideo(video);
                      setActiveStepIdx(0);
                    }}
                    className="border border-[rgba(18,19,22,0.2)] px-3 py-1.5 text-xs font-medium text-[#121316] transition-colors hover:border-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6] whitespace-nowrap"
                  >
                    Read Transcript
                  </button>
                  {video.youtubeUrl && (
                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#1D3A5F] px-3 py-1.5 text-xs font-medium text-[#1D3A5F] transition-colors hover:bg-[#1D3A5F] hover:text-[#FAF9F6] whitespace-nowrap"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* On-Scene Vertical Video Footage */}
      <div className="mt-12 border-t border-[rgba(18,19,22,0.14)] pt-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-display text-lg font-medium text-[#121316]">
            On-Scene Clips
          </h3>
          <span className="font-mono-tabular text-xs text-[#64676E]">
            {SCENE_VIDEOS.length} Clips · Seifertova Viaduct
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {SCENE_VIDEOS.map((clip, idx) => (
            <figure key={clip.id} className="flex flex-col">
              <div className="relative aspect-[9/16] w-full overflow-hidden border border-[rgba(18,19,22,0.18)] bg-[#121316]">
                <video
                  src={clip.src}
                  poster={clip.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={clip.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[#64676E]">
                  0{idx + 1} · {clip.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Archival Slide Strip */}
      <div className="mt-12 border-t border-[rgba(18,19,22,0.14)] pt-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-medium text-[#121316]">
            {VIDEO_SECTION_COPY.deckTitle}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-mono-tabular text-xs text-[#64676E]">
              0{slideIdx + 1} / 0{ARCHIVAL_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) =>
                    (prev - 1 + ARCHIVAL_SLIDES.length) % ARCHIVAL_SLIDES.length
                )
              }
              aria-label="Previous archival slide"
              className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev + 1) % ARCHIVAL_SLIDES.length)
              }
              aria-label="Next archival slide"
              className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] hover:bg-[#121316] hover:text-[#FAF9F6]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHIVAL_SLIDES.map((item, idx) => {
            const isSelected = idx === slideIdx;
            return (
              <div
                key={item.id}
                className={`flex flex-col transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className="group text-left"
                >
                  <div
                    className={`relative h-[180px] w-full overflow-hidden bg-[#171B21] ${
                      isSelected ? 'ring-2 ring-[#1D3A5F]' : ''
                    }`}
                  >
                    <ParallaxLayer
                      innerPercent={
                        parallaxConfig.videoAndSlides.thumbnailInnerPercent
                      }
                      label={`slide-thumb-${idx + 1}`}
                      className="h-[118%] -top-[9%] w-full"
                    >
                      <div className="relative h-full w-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 320px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>
                    </ParallaxLayer>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-wider text-[#64676E]">
                    <span>{item.code}</span>
                    {isSelected && (
                      <span className="text-[#1D3A5F]">Selected</span>
                    )}
                  </div>
                  <p className="mt-1 font-display text-base font-medium text-[#121316]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64676E]">
                    {item.detail}
                  </p>
                </button>
                {item.sourceUrl && (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-fit items-center gap-1 font-mono-tabular text-[11px] text-[#1D3A5F] underline-offset-4 hover:underline"
                  >
                    <span>{item.sourceLabel ?? 'Source'}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Transcript & Video Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/80 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-3xl border border-[rgba(250,249,246,0.2)] bg-[#171B21] text-[#FAF9F6]">
            <div className="flex items-center justify-between border-b border-[#FAF9F6]/15 px-6 py-4">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#FAF9F6]/65">
                  {activeVideo.category} · {activeVideo.duration}
                </p>
                <h3
                  id="video-modal-title"
                  className="mt-0.5 font-display text-xl font-medium"
                >
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close brief viewer"
                onClick={() => setActiveVideo(null)}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#FAF9F6]/25 text-[#FAF9F6] hover:bg-[#FAF9F6]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeVideo.youtubeId ? (
              <div className="aspect-video w-full bg-[#121316]">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="relative h-[260px] w-full overflow-hidden bg-[#121316] sm:h-[320px]">
                <Image
                  src={activeVideo.image}
                  alt={activeVideo.title}
                  fill
                  sizes="768px"
                  referrerPolicy="no-referrer"
                  className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-[#121316]/40 to-transparent" />
              </div>
            )}

            <div className="border-t border-[#FAF9F6]/15 px-6 py-4">
              <p className="font-mono-tabular text-xs text-[#FAF9F6]/70">
                Sequence Timecode{' '}
                {activeVideo.transcriptSteps[activeStepIdx].time}
              </p>
              <p className="mt-1.5 font-editorial text-base leading-relaxed text-[#FAF9F6]">
                {activeVideo.transcriptSteps[activeStepIdx].note}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[#FAF9F6]/15 p-4 sm:grid-cols-4">
              {activeVideo.transcriptSteps.map((step, i) => (
                <button
                  key={step.time}
                  type="button"
                  onClick={() => setActiveStepIdx(i)}
                  className={`border p-2.5 text-left transition-colors ${
                    i === activeStepIdx
                      ? 'border-[#FAF9F6] bg-[#1D3A5F] text-[#FAF9F6]'
                      : 'border-[#FAF9F6]/15 text-[#FAF9F6]/70 hover:border-[#FAF9F6]/45'
                  }`}
                >
                  <span className="block font-mono-tabular text-[11px]">
                    {step.time}
                  </span>
                  <span className="mt-1 block truncate text-xs font-medium">
                    Segment 0{i + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
