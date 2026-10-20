'use client';

import React from 'react';
import Link from 'next/link';

const NEWS_ITEMS = [
  'DeepSeek R1 updates benchmark lead across complex reasoning tasks.',
  'Claude 3.5 Sonnet expands sandboxed computer use API for desktop automation.',
  'Healthcare AI algorithms achieve breakthrough accuracy in multi-modal oncology diagnostics.',
  'Autonomous humanoid robotics enter commercial automotive production facilities.',
  'OpenAI updates o1 reasoning system with high throughput code verification pipelines.',
  'Quantum hybrid processors demonstrate verifiable speedups for enterprise portfolio simulation.'
];

export default function NewsTicker() {
  return (
    <div className="border-b border-slate-800/80 bg-[#090d18] px-4 py-2.5 overflow-hidden">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 px-2 py-0.5 rounded font-black text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/30 uppercase tracking-wider">
            Live Breaking
          </span>

          <div className="relative w-full overflow-hidden mask-fade">
            <div className="animate-marquee flex items-center gap-10 text-slate-300 font-medium text-xs whitespace-nowrap">
              {[...NEWS_ITEMS, ...NEWS_ITEMS].map((item, idx) => (
                <span key={idx} className="flex items-center gap-3 shrink-0">
                  <span>{item}</span>
                  <span className="text-slate-600 font-bold">•</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Clean SVG Arrow - Zero encoding artifacts */}
        <Link
          href="/news"
          className="shrink-0 text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1.5 transition z-10 bg-[#090d18] pl-3 py-0.5"
        >
          <span>News &amp; Archives</span>
          <svg className="w-3.5 h-3.5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}