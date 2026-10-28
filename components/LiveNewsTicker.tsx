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

export default function LiveNewsTicker() {
  const [items, setItems] = useState<TickerItem[]>([]);
  const [lastSync, setLastSync] = useState<string>('Just now');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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

  // Bulletproof 60fps JavaScript scroll ticker animation loop
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || items.length === 0) return;

    let animationFrameId: number;
    const speed = 0.8; // Pixels per frame scroll speed

    function scrollStep() {
      if (container) {
        container.scrollLeft += speed;
        // When we reach the midpoint of the tripled items, jump back seamlessly to 0
        const maxScroll = container.scrollWidth / 3;
        if (container.scrollLeft >= maxScroll) {
          container.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    }

    animationFrameId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animationFrameId);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-[#090d16] border-b border-indigo-500/30 text-slate-200 shadow-md overflow-hidden">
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

        {/* JS-Driven Smooth Scrolling Ticker Track */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 min-w-0 overflow-x-hidden whitespace-nowrap flex items-center gap-10 select-none cursor-pointer no-scrollbar"
          onMouseEnter={(e) => {
            // Allow manual horizontal scroll or pause on hover
            const el = e.currentTarget;
            el.style.overflowX = 'auto';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.overflowX = 'hidden';
          }}
        >
          {/* Tripled items for a seamless 33.3% loop */}
          {[...items, ...items, ...items].map((item, idx) => (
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
  );
}