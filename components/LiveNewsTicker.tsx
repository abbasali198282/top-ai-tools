'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface TickerItem {
  id: string;
  title: string;
  category: string;
  sourceName: string;
  publishedAt: string;
}

export default function LiveNewsTicker() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [lastSync, setLastSync] = useState<string>('Just now');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  async function loadLatestNews() {
    try {
      const res = await fetch(`/api/cron/news-sync?t=${Date.now()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (data?.stories && Array.isArray(data.stories)) {
        setItems(data.stories);
        setLastSync(
          new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        );
      }
    } catch (err) {
      console.error('Live ticker sync error:', err);
    }
  }

  useEffect(() => {
    loadLatestNews();
    // Auto-refresh live news every 5 minutes (300,000 ms)
    const refreshTimer = setInterval(loadLatestNews, 5 * 60 * 1000);
    return () => clearInterval(refreshTimer);
  }, []);

  useEffect(() => {
    if (items.length <= 1) return;
    // Rotate highlighted headline every 6 seconds alongside smooth marquee
    const rotateTimer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(rotateTimer);
  }, [items]);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] || items[0];

  return (
    <div className="w-full bg-[#090d16] border-y border-indigo-500/30 text-slate-200 overflow-hidden shadow-lg">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Left Live Pulse Badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-black uppercase tracking-wider bg-indigo-600 text-white px-2.5 py-0.5 rounded-full">
            LIVE AI WIRE
          </span>
          <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
            Synced {lastSync} (5m Auto-Refresh)
          </span>
        </div>

        {/* Center Rotating Live Headline -> Clicks straight to its dedicated full story */}
        <div className="flex-1 min-w-0 w-full">
          <Link
            href={`/news/${activeItem.id}`}
            className="group flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-cyan-400 transition truncate"
          >
            <span className="text-cyan-400 font-mono text-[11px] shrink-0">
              [{activeItem.sourceName}]
            </span>
            <span className="truncate group-hover:underline">
              {activeItem.title}
            </span>
            <span className="text-[11px] font-extrabold text-indigo-400 shrink-0 ml-1">
              Read Full Story &amp; Video →
            </span>
          </Link>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <button
            onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition"
            title="Previous Headline"
          >
            ◀
          </button>
          <span className="text-[11px] font-mono text-slate-400">
            {activeIndex + 1}/{items.length}
          </span>
          <button
            onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition"
            title="Next Headline"
          >
            ▶
          </button>
        </div>
      </div>

      {/* Secondary Scrolling Strip of All Live Ticker Stories */}
      <div className="bg-[#06080e] border-t border-slate-800/80 px-4 py-1.5 overflow-x-auto no-scrollbar">
        <div className="max-w-[1400px] mx-auto flex items-center gap-6 whitespace-nowrap text-[11px]">
          {items.map((item, idx) => (
            <Link
              key={item.id}
              href={`/news/${item.id}`}
              className={`inline-flex items-center gap-1.5 transition ${
                idx === activeIndex
                  ? 'text-cyan-400 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-indigo-500">●</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}