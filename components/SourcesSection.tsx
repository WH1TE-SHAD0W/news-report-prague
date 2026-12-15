'use client';

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  SOURCE_DOCUMENTS,
  SOURCES_SECTION_COPY,
  TOOLS_USED,
  type SourceDocument,
} from '@/lib/content';

type FilterCategory = 'All' | SourceDocument['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Official Bodies',
  'News Outlets',
  'Direct Reports',
];

/**
 * Section 10: Sources — no parallax, plain archival content.
 * Rendered on solid #F2F0EC above the reveal-from-behind footer.
 */
export function SourcesSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleDocs =
    filter === 'All'
      ? SOURCE_DOCUMENTS
      : SOURCE_DOCUMENTS.filter((doc) => doc.category === filter);

  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="relative z-10 border-b border-[rgba(18,19,22,0.14)] bg-[#F2F0EC] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[rgba(18,19,22,0.14)] pb-5">
          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
              {SOURCES_SECTION_COPY.kicker}
            </p>
            <h2
              id="sources-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#121316] sm:text-4xl"
            >
              {SOURCES_SECTION_COPY.heading}
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter sources by type"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-[#1D3A5F] text-[#FAF9F6]'
                    : 'border border-[rgba(18,19,22,0.18)] text-[#64676E] hover:border-[#121316] hover:text-[#121316]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Plain, un-animated source ledger */}
        <div className="divide-y divide-[rgba(18,19,22,0.14)] border-y border-[rgba(18,19,22,0.14)]">
          {visibleDocs.map((doc) => {
            const isOpen = expandedId === doc.id;
            const sourceAnchorNum = doc.id.replace('src-', '');
            return (
              <div
                key={doc.id}
                id={`source-${sourceAnchorNum}`}
                className="scroll-mt-24 py-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : doc.id)}
                    aria-expanded={isOpen}
                    className="grid flex-1 grid-cols-1 items-baseline gap-2 text-left md:grid-cols-12"
                  >
                    <span className="font-mono-tabular text-xs text-[#1D3A5F] md:col-span-1">
                      {doc.number}
                    </span>
                    <span className="font-display text-base font-medium text-[#121316] md:col-span-10">
                      {doc.title}
                    </span>
                    <span className="flex items-center justify-end font-mono-tabular text-xs text-[#121316] md:col-span-1">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {doc.url && !isOpen && (
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono-tabular text-[11px] font-medium text-[#1D3A5F] underline-offset-4 hover:underline"
                    >
                      <span>Link</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  )}
                </div>

                {isOpen && (
                  <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-12">
                    <div className="space-y-2 md:col-span-10 md:col-start-2">
                      <p className="font-mono-tabular text-xs text-[#1D3A5F]">
                        {doc.institution} · {doc.year}
                      </p>
                      <p className="text-sm leading-relaxed text-[#64676E]">
                        {doc.summary}
                      </p>
                      {doc.url && (
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-full items-center gap-1.5 break-all font-mono-tabular text-xs font-medium text-[#1D3A5F] underline underline-offset-4 hover:text-[#121316]"
                        >
                          <span>{doc.url}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tools Used Colophon */}
        <div
          id="tools-used"
          className="mt-14 border-t border-[rgba(18,19,22,0.14)] pt-8"
        >
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#64676E]">
                Visual &amp; Editorial Stack
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-[#121316]">
                Tools Used
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOOLS_USED.map((tool) => (
              <a
                key={tool.id}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[rgba(18,19,22,0.14)] bg-[#FAF9F6] p-4 transition-colors hover:border-[#1D3A5F]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-medium text-[#121316] group-hover:text-[#1D3A5F]">
                    {tool.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#64676E] group-hover:text-[#1D3A5F]" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64676E]">
                  {tool.role}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
