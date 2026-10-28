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
    // Refresh live news feed every 5 minutes (300,000 ms)
    const refreshTimer = setInterval(loadLatestNews, 5 * 60 * 1000);
    return () => clearInterval(refreshTimer);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-[#090d16] border-y border-indigo-500/30 text-slate-200 overflow-hidden shadow-lg">
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-ticker-marquee {
          display: flex;
          width: max-content;
          animation: marquee 45s linear infinite;
        }
        .animate-ticker-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left Live Pulse Badge */}
        <div className="flex items-center gap-2.5 shrink-0 z-10 bg-[#090d16] pr-4">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-black uppercase tracking-wider bg-indigo-600 text-white px-2.5 py-0.5 rounded-full shadow">
            LIVE AI WIRE
          </span>
          <span className="text-[11px] font-mono text-slate-400 hidden md:inline">
            Synced {lastSync} (5m Auto)
          </span>
        </div>

        {/* Continuous Smooth Scrolling Marquee Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-ticker-marquee flex items-center gap-12 whitespace-nowrap">
            {/* Render items twice to create a seamless infinite loop */}
            {[...items, ...items].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/news/${item.id}`}
                className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-cyan-400 transition group"
              >
                <span className="text-cyan-400 font-mono text-[10px] bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
                  {item.sourceName}
                </span>
                <span className="group-hover:underline">{item.title}</span>
                <span className="text-indigo-400 text-xs">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}