'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_META } from '@/lib/content';

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(18,19,22,0.14)] bg-[#F2F0EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-3.5 md:px-10">
        {/* Zone 1: Single-line editorial masthead wordmark */}
        <a
          href="#top"
          className="font-display text-base font-medium tracking-tight text-[#121316] whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3A5F]"
        >
          {SITE_META.brandWordmark}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#64676E]"
        >
          {SITE_META.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#121316] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3A5F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_META.ctaHref}
            className="hidden sm:inline-flex items-center justify-center bg-[#1D3A5F] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF9F6] transition-colors duration-150 hover:bg-[#121316] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3A5F]"
          >
            {SITE_META.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(18,19,22,0.2)] text-[#121316] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile sections"
          className="border-t border-[rgba(18,19,22,0.14)] bg-[#F2F0EC] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {SITE_META.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#121316]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
