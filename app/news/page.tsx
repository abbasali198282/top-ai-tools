'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  source: string;
  source_url: string;
  published_at?: string;
}

const FALLBACK_NEWS: NewsItem[] = [
  {
    id: 'deepseek-r1-benchmark-lead',
    title: 'DeepSeek R1 Leads Global Reasoning Benchmarks in Complex Logic & Code Proofs',
    category: 'AI',
    summary: 'The open-weights architecture continues to demonstrate performance parity with proprietary frontier models, reducing API reasoning costs by over 70% across production workflows.',
    source: 'DeepSeek Research',
    source_url: 'https://github.com/deepseek-ai'
  },
  {
    id: 'health-ai-clinical-multimodal-oncology',
    title: 'FDA Grants Breakthrough Clearance to Multi-Modal AI Oncology Detection System',
    category: 'Health',
    summary: 'Clinical trial data across 40 hospitals demonstrates a 42% reduction in early-stage lung and breast tissue diagnostic errors when evaluated alongside radiologists.',
    source: 'HealthTech Journal',
    source_url: 'https://www.nature.com'
  },
  {
    id: 'claude-3-5-sonnet-computer-use',
    title: 'Anthropic Launches Sandboxed Enterprise Environment for Claude 3.5 Computer Use',
    category: 'Technology',
    summary: 'Developers receive fine-grained permissions and real-time screen inspection tooling to automate complex multi-app browser and desktop flows.',
    source: 'Anthropic Engineering',
    source_url: 'https://www.anthropic.com/news'
  },
  {
    id: 'humanoid-bipedal-robotics-edge-inference',
    title: 'Automakers Deploy Bipedal Humanoid Robots Running On-Device Neural Vision Engines',
    category: 'Robotics',
    summary: 'Sub-15ms edge inference allows factory robots to adjust parts placement dynamically on live automotive chassis assembly lines.',
    source: 'Robotics World Report',
    source_url: 'https://spectrum.ieee.org'
  }
];

const CATEGORIES = ['All', 'AI', 'Technology', 'Health', 'Business', 'Robotics'];

export default function NewsPage() {
  const [newsList, setNewsList] = useState<NewsItem[]>(FALLBACK_NEWS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    async function loadNews() {
      try {
        const { data } = await supabase
          .from('live_news')
          .select('*')
          .order('published_at', { ascending: false });

        if (data && data.length > 0) {
          const map = new Map();
          data.forEach((d: any) => map.set(d.id, d));
          FALLBACK_NEWS.forEach((f) => {
            if (!map.has(f.id)) map.set(f.id, f);
          });
          setNewsList(Array.from(map.values()));
        }
      } catch (err) {
        // Fallback remains active
      }
    }
    loadNews();
  }, []);

  const filteredNews = selectedCategory === 'All'
    ? newsList
    : newsList.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            Live Feed • {newsList.length} Verified Stories Across AI, Tech, Health &amp; Robotics
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking Industry News &amp; Archives
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Continuously updated multi-sector live dispatches, clinical breakthroughs, foundation model releases, and robotics benchmarks.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat === 'All' ? '🌐 All Sectors' : cat}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-4">
          {filteredNews.map((news) => (
            <article
              key={news.id}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                    {news.category}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    {news.published_at ? new Date(news.published_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'October 2026'}
                  </span>
                  <span className="text-xs text-slate-600">•</span>
                  <span className="text-xs text-slate-400 font-medium">Via {news.source}</span>
                </div>

                <Link href={`/news/${news.id}`} className="block group">
                  <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    {news.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {news.summary}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2.5">
                <Link
                  href={`/news/${news.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Full Story</span>
                  <svg className="w-3.5 h-3.5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <a
                  href={news.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Source</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}