'use client';

import React, { useEffect, useRef, useState } from 'react';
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

const SCROLL_SPEED_PX_PER_SECOND = 65;

export default function LiveNewsTicker() {
  const [items, setItems] = useState<TickerItem[]>(INITIAL_FALLBACK);
  const [lastSync, setLastSync] = useState<string>('Live');

  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);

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

  // Keep a constant scroll speed: the CSS animation slides the track by exactly
  // one copy width, so the duration is derived from the measured width.
  // Re-measures on resize, font load and headline changes, which also heals the
  // case where the first measurement happened before layout was ready.
  useEffect(() => {
    const track = trackRef.current;
    const firstHalf = firstHalfRef.current;
    if (!track) return;

    const applyDuration = () => {
      const halfWidth = firstHalf?.offsetWidth ?? 0;
      if (halfWidth <= 0) return;
      const duration = Math.max(15, halfWidth / SCROLL_SPEED_PX_PER_SECOND);
      track.style.setProperty('--ticker-duration', `${duration.toFixed(2)}s`);
    };

    applyDuration();

    const observer = new ResizeObserver(applyDuration);
    if (firstHalf) observer.observe(firstHalf);

    window.addEventListener('resize', applyDuration);
    if (document.fonts?.ready) {
      document.fonts.ready.then(applyDuration).catch(() => {});
    }

    const retry = window.setTimeout(applyDuration, 250);
    const retryLate = window.setTimeout(applyDuration, 1200);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', applyDuration);
      window.clearTimeout(retry);
      window.clearTimeout(retryLate);
    };
  }, [items]);

  const renderItems = (copy: 'c1' | 'c2') =>
    items.map((item, idx) => (
      <Link
        key={`${copy}-${item.id}-${idx}`}
        href={`/news/${item.id}`}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-200 hover:text-cyan-400 transition group shrink-0 whitespace-nowrap"
      >
        <span className="text-cyan-400 font-mono text-[10px] bg-cyan-950/90 border border-cyan-500/40 px-2 py-0.5 rounded">
          [{item.sourceName}]
        </span>
        <span className="group-hover:underline">{item.title}</span>
        <span className="text-indigo-400 font-black">→</span>
      </Link>
    ));

  return (
    <div className="ticker-bar w-full bg-[#080c15] border-y border-indigo-500/30 text-slate-200 shadow-lg overflow-hidden select-none">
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
          {/* CSS-driven track: copy 1 is measured, copy 2 makes the loop seamless */}
          <div ref={trackRef} className="ticker-track">
            <div ref={firstHalfRef} className="flex items-center gap-10 pr-10 shrink-0">
              {renderItems('c1')}
            </div>
            <div className="flex items-center gap-10 pr-10 shrink-0" aria-hidden="true">
              {renderItems('c2')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
