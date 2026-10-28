'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

interface TickerItem {
  id: string;
  title: string;
  category: string;
  sourceName: string;
  publishedAt: string;
}

const INITIAL_FALLBACK: TickerItem[] = [
  {
    id: 'superhuman-ai-instant-reply-split-inbox-2026-launch',
    title: 'Superhuman AI Unveils Autonomous Split Inbox & Sub-50ms Instant Reply Engine (superhuman.ai)',
    category: 'Productivity AI',
    sourceName: 'Superhuman Blog',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'openai-gpt-5-realtime-api-auto-labels-enterprise',
    title: 'OpenAI Releases Low-Latency Enterprise Agent API with Native Auto Labels (openai.com)',
    category: 'Frontier Models',
    sourceName: 'OpenAI Newsroom',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'anthropic-claude-computer-use-sandbox-update',
    title: 'Anthropic Upgrades Claude Autonomous Browser Sandbox & Instant Reply Workflows (anthropic.com)',
    category: 'Agent Security',
    sourceName: 'Anthropic Research',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'perplexity-sonar-enterprise-rag-hybrid-search',
    title: 'Perplexity Sonar Pro Launches Real-Time Citation Engine & Split Inbox Feeds (perplexity.ai)',
    category: 'AI Search',
    sourceName: 'Perplexity AI',
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'cursor-ai-multi-file-composer-ast-refactoring',
    title: 'Cursor IDE Ships Multi-File Agent Composer with Zero-Latency Code Synthesis (cursor.com)',
    category: 'Developer Tools',
    sourceName: 'Cursor Changelog',
    publishedAt: new Date().toISOString(),
  },
];

export default function LiveNewsTicker() {
  const [items, setItems] = useState<TickerItem[]>(INITIAL_FALLBACK);
  const [lastSync, setLastSync] = useState<string>('Live');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<number>(0);

  async function loadLatestNews() {
    try {
      const res = await fetch(`/api/cron/news-sync?t=${Date.now()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (data?.stories && Array.isArray(data.stories) && data.stories.length > 0) {
        setItems(data.stories);
        setLastSync(
          new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        );
      }
    } catch (err) {
      console.error('Live ticker sync error:', err);
    }
  }

  // Fetch immediately and refresh every 5 minutes (300,000 ms)
  useEffect(() => {
    loadLatestNews();
    const refreshTimer = setInterval(loadLatestNews, 5 * 60 * 1000);
    return () => clearInterval(refreshTimer);
  }, []);

  // Direct GPU-accelerated pixel transform loop (Zero CSS/Tailwind dependency)
  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = performance.now();
    const pixelsPerSecond = 65; // Smooth, clearly visible movement speed

    function animate(now: number) {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (!isPaused && trackRef.current && firstHalfRef.current) {
        const halfWidth = firstHalfRef.current.offsetWidth;
        if (halfWidth > 0) {
          offsetRef.current -= pixelsPerSecond * dt;
          if (Math.abs(offsetRef.current) >= halfWidth) {
            offsetRef.current += halfWidth;
          }
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, items]);

  return (
    <div
      className="w-full bg-[#080c15] border-y border-indigo-500/30 text-slate-200 shadow-lg overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center gap-4">
        {/* Left Live Pulse Badge */}
        <Link
          href="/news"
          className="flex items-center gap-2 shrink-0 z-20 bg-[#080c15] pr-3 border-r border-slate-800 hover:opacity-90 transition"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-600 text-white px-2.5 py-0.5 rounded-full shadow">
            LIVE TICKER
          </span>
          <span className="text-[10px] font-mono text-emerald-400 hidden sm:inline">
            ● {lastSync}
          </span>
        </Link>

        {/* Viewport Window */}
        <div className="flex-1 min-w-0 overflow-hidden relative">
          {/* Moving Hardware-Accelerated Track */}
          <div
            ref={trackRef}
            style={{
              display: 'flex',
              width: 'max-content',
              willChange: 'transform',
            }}
          >
            {/* Copy 1 (Measured by firstHalfRef for exact pixel loop reset) */}
            <div ref={firstHalfRef} className="flex items-center gap-10 pr-10 shrink-0">
              {items.map((item, idx) => (
                <Link
                  key={`c1-${item.id}-${idx}`}
                  href={`/news/${item.id}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 hover:text-cyan-400 transition group shrink-0 whitespace-nowrap"
                >
                  <span className="text-cyan-400 font-mono text-[10px] bg-cyan-950/90 border border-cyan-500/40 px-2 py-0.5 rounded">
                    [{item.sourceName}]
                  </span>
                  <span className="group-hover:underline">{item.title}</span>
                  <span className="text-indigo-400 font-black">→</span>
                </Link>
              ))}
            </div>

            {/* Copy 2 (Seamless Continuation) */}
            <div className="flex items-center gap-10 pr-10 shrink-0" aria-hidden="true">
              {items.map((item, idx) => (
                <Link
                  key={`c2-${item.id}-${idx}`}
                  href={`/news/${item.id}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 hover:text-cyan-400 transition group shrink-0 whitespace-nowrap"
                >
                  <span className="text-cyan-400 font-mono text-[10px] bg-cyan-950/90 border border-cyan-500/40 px-2 py-0.5 rounded">
                    [{item.sourceName}]
                  </span>
                  <span className="group-hover:underline">{item.title}</span>
                  <span className="text-indigo-400 font-black">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}