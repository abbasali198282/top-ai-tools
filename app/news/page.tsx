'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'
);

interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  source: string;
  source_url: string;
  published_at?: string;
  content?: string;
}

const ITEMS_PER_PAGE = 10;
const CATEGORIES = ['All', 'AI', 'Technology', 'Health', 'Business', 'Robotics'];

function NewsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const currentPage = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const selectedCategory = searchParams.get('category') || 'All';

  useEffect(() => {
    async function fetchArchivedNews() {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('live_news')
          .select('*')
          .order('published_at', { ascending: false });

        if (data && !error && data.length > 0) {
          setNewsList(data);
        }
      } catch (err) {
        console.error('Error fetching live news:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchArchivedNews();
  }, []);

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'All') return newsList;
    return newsList.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [newsList, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);

  const paginatedNews = useMemo(() => {
    const start = (validPage - 1) * ITEMS_PER_PAGE;
    return filteredNews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNews, validPage]);

  const handleCategoryChange = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('category', cat);
    params.set('page', '1');
    router.push(`/news?${params.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`/news?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            Live Archive • {filteredNews.length} Permanent Stories Published Across AI &amp; Tech
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking Industry News &amp; Archives
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Permanent, continuously updated multi-sector live dispatches. Every news report is archived permanently with exhaustive historical context and verified original sources.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory.toLowerCase() === cat.toLowerCase()
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat === 'All' ? '🌐 All Sectors' : cat}
              </button>
            ))}
          </div>
        </header>

        {loading ? (
          <div className="py-20 text-center text-slate-500 font-mono text-sm">
            Synchronizing permanent news records from database...
          </div>
        ) : paginatedNews.length === 0 ? (
          <div className="py-20 text-center text-slate-500 font-mono text-sm">
            No news articles found in this category.
          </div>
        ) : (
          <div className="space-y-4">
            {paginatedNews.map((news) => (
              <article
                key={news.id}
                className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-xl hover:shadow-cyan-950/10"
              >
                <div className="space-y-2.5 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                      {news.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {news.published_at ? new Date(news.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'October 2026'}
                    </span>
                    <span className="text-xs text-slate-600">•</span>
                    <span className="text-xs text-slate-400 font-medium">Via {news.source}</span>
                  </div>

                  <Link href={`/news/${news.id}`} className="block group">
                    <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition leading-snug">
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
                    <span>Full 1,000+ Word Story</span>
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
        )}

        {/* Dynamic Multi-Page Pagination Bar */}
        {totalPages > 1 && (
          <nav aria-label="News Pagination" className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-400 font-mono">
              Showing <span className="text-white font-bold">{((validPage - 1) * ITEMS_PER_PAGE) + 1}</span> - <span className="text-white font-bold">{Math.min(validPage * ITEMS_PER_PAGE, filteredNews.length)}</span> of <span className="text-white font-bold">{filteredNews.length}</span> news articles
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={validPage <= 1}
                onClick={() => handlePageChange(validPage - 1)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-8 h-8 rounded-xl text-xs font-bold transition flex items-center justify-center ${
                      validPage === pageNum
                        ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                        : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={validPage >= totalPages}
                onClick={() => handlePageChange(validPage + 1)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          </nav>
        )}
      </main>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#07090e] text-slate-400 p-10 font-mono text-center">Loading News Archive...</div>}>
      <NewsContent />
    </Suspense>
  );
}