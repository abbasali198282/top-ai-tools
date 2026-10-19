'use client';
import Link from 'next/link';

const NEWS_ITEMS = [
  'decrease in hallucination rates across complex legal reasoning tasks. [DeepSeek] DeepSeek R1 updates benchmark lead.',
  'Claude 3.5 Sonnet introduces computer use API integration with autonomous browser capabilities.',
  'OpenAI updates o1 reasoning system with high throughput code verification pipelines.',
  'Superhuman Mail AI expands enterprise automation suite across Microsoft 365 environments.',
  'Synthesia launches realistic expressiveness update for 140+ language avatars.'
];

export default function NewsTicker() {
  return (
    <div className="border-b border-slate-800/80 bg-[#090d18] px-4 py-2.5 overflow-hidden">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-4 text-xs">
        
        {/* Live indicator badge */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold tracking-wider shrink-0 text-[10px] z-10 bg-[#090d18]">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping"></span>
            LIVE BREAKING
          </span>

          {/* Smooth Continuous Marquee Container */}
          <div className="relative w-full overflow-hidden mask-fade">
            <div className="animate-marquee flex items-center gap-12 text-slate-300 font-medium text-xs">
              {/* Duplicate array twice for seamless infinite loop */}
              {[...NEWS_ITEMS, ...NEWS_ITEMS].map((item, idx) => (
                <span key={idx} className="flex items-center gap-3 shrink-0">
                  <span>{item}</span>
                  <span className="text-slate-600">â€¢</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <Link
          href="/news"
          className="shrink-0 text-cyan-400 hover:text-cyan-300 font-semibold inline-flex items-center gap-1 transition z-10 bg-[#090d18] pl-2"
        >
          News &amp; Archives â†’
        </Link>
      </div>
    </div>
  );
}

