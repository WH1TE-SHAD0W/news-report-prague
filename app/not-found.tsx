import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F2F0EC] px-6 py-24 text-[#121316]">
      <div className="w-full max-w-xl border border-[rgba(18,19,22,0.16)] bg-[#FAF9F6] p-8 sm:p-12">
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#64676E]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#121316] sm:text-4xl">
          Section Not Located in Report
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#64676E]">
          The requested page or route does not exist in this report on the
          Prague train collision.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-[#1D3A5F] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF9F6] transition-colors hover:bg-[#121316]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Full Report</span>
        </Link>
      </div>
    </main>
  );
}
