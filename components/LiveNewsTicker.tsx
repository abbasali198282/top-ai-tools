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
    const refreshTimer = setInterval(loadLatestNews, 5 * 60 * 1000);
    return () => clearInterval(refreshTimer);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-[#090d16] border-b border-indigo-500/30 text-slate-200 shadow-md overflow-hidden">
      <style jsx>{`
        @keyframes marqueeMove {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marqueeMove 40s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center gap-4">
        {/* Left Live Pulse Badge */}
        <div className="flex items-center gap-2 shrink-0 z-20 bg-[#090d16] pr-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-600 text-white px-2 py-0.5 rounded shadow">
            LIVE TICKER
          </span>
          <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
            {lastSync}
          </span>
        </div>

        {/* Guaranteed Moving Marquee Track */}
        <div className="flex-1 min-w-0 overflow-hidden relative">
          <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
            {/* Render items twice for a perfect 50% translation loop */}
            {[...items, ...items].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/news/${item.id}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-cyan-400 transition group shrink-0"
              >
                <span className="text-cyan-400 font-mono text-[10px] bg-cyan-950/80 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                  {item.sourceName}
                </span>
                <span className="group-hover:underline">{item.title}</span>
                <span className="text-indigo-400">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}