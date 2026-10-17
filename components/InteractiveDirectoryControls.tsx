'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ToolItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  pricing_type: string;
}

interface Props {
  tools: ToolItem[];
  currentPage: number;
  totalPages: number;
  activeCategory?: string;
  activeFilter?: string;
}

export default function InteractiveDirectoryControls({
  tools,
  currentPage,
  totalPages,
  activeCategory,
  activeFilter,
}: Props) {
  // Mobile / Hamburger Drawer State
  const [menuOpen, setMenuOpen] = useState(false);

  // Staged Tools for Comparison (2 to 4 tools)
  const [stagedSlugs, setStagedSlugs] = useState<string[]>([
    'chatgpt',
    'claude-3-5-sonnet',
    'cursor',
  ]);
  const [modalOpen, setModalOpen] = useState(false);

  function toggleStage(slug: string) {
    if (stagedSlugs.includes(slug)) {
      setStagedSlugs(stagedSlugs.filter((s) => s !== slug));
    } else {
      if (stagedSlugs.length >= 4) {
        alert('You can compare a maximum of 4 tools at once.');
        return;
      }
      setStagedSlugs([...stagedSlugs, slug]);
    }
  }

  function clearAll() {
    setStagedSlugs([]);
  }

  // Generate pagination query link
  function getPageUrl(p: number) {
    const params = new URLSearchParams();
    if (activeCategory) params.set('category', activeCategory);
    if (activeFilter) params.set('filter', activeFilter);
    params.set('page', p.toString());
    return `/?${params.toString()}`;
  }

  return (
    <>
      {/* 1. Mobile Menu Drawer (Screenshot_3) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-80 max-w-full bg-[#0b0f19] border-l border-slate-800 p-6 flex flex-col justify-between h-full shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                <span className="font-bold text-white text-base">Directory Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
                >
                  ✕
                </button>
              </div>
              <nav className="mt-6 space-y-3 text-sm">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-200"
                >
                  ⚡ All AI Tools Directory
                </Link>
                <Link
                  href="/?filter=top50"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  ★ Top 50 Benchmarks
                </Link>
                <Link
                  href="/news"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  📰 Breaking AI News & Archives
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  🛡 Editorial Methodology
                </Link>
                <a
                  href="mailto:contact@topai-tools.org"
                  className="block px-4 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold"
                >
                  + Submit Software Listing
                </a>
              </nav>
            </div>
            <div className="text-xs text-slate-500 border-t border-slate-800 pt-4">
              © 2026 Top AI Tools Directory
            </div>
          </div>
        </div>
      )}

      {/* Floating Menu Button Trigger (Syncs with Navbar Icon) */}
      <div className="fixed top-4 right-4 z-40 sm:hidden">
        <button
          onClick={() => setMenuOpen(true)}
          className="p-2.5 bg-[#0e1424] text-slate-300 hover:text-white border border-slate-700 rounded-xl shadow-lg"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* 2. Pagination Navigation Bar (Screenshot_5) */}
      {totalPages > 1 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-wrap items-center justify-center gap-2 border-t border-slate-800/80 mt-12">
          {currentPage > 1 ? (
            <Link
              href={getPageUrl(currentPage - 1)}
              className="px-4 py-2 bg-[#0c101a] border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              ← Previous
            </Link>
          ) : (
            <span className="px-4 py-2 bg-slate-900/30 border border-slate-900 rounded-xl text-xs font-semibold text-slate-600 cursor-not-allowed">
              ← Previous
            </span>
          )}

          <div className="flex items-center gap-1">
            {[...Array(Math.min(totalPages, 7))].map((_, idx) => {
              const pageNumber = idx + 1;
              const isCurrent = pageNumber === currentPage;
              return (
                <Link
                  key={pageNumber}
                  href={getPageUrl(pageNumber)}
                  className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-bold transition ${
                    isCurrent
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-[#0c101a] border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {pageNumber}
                </Link>
              );
            })}
            {totalPages > 7 && <span className="text-slate-600 px-1 text-xs">...</span>}
            {totalPages > 7 && (
              <Link
                href={getPageUrl(totalPages)}
                className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-bold transition ${
                  totalPages === currentPage
                    ? 'bg-indigo-600 text-white'
                    : 'bg-[#0c101a] border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {totalPages}
              </Link>
            )}
          </div>

          {currentPage < totalPages ? (
            <Link
              href={getPageUrl(currentPage + 1)}
              className="px-4 py-2 bg-[#0c101a] border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              Next →
            </Link>
          ) : (
            <span className="px-4 py-2 bg-slate-900/30 border border-slate-900 rounded-xl text-xs font-semibold text-slate-600 cursor-not-allowed">
              Next →
            </span>
          )}
        </div>
      )}

      {/* 3. Bottom Comparison Dock (Screenshot_6) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl bg-[#0b0f1be6] backdrop-blur-md border border-slate-800 p-3.5 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-3 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300">
            ⇄
          </div>
          <div>
            <div className="text-xs font-bold text-white">
              Compare Staged Tools ({stagedSlugs.length}/4 Selected)
            </div>
            <div className="text-[11px] text-slate-400">
              {stagedSlugs.length > 0 ? stagedSlugs.join(' vs ') : 'No tools selected'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {stagedSlugs.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="px-3 py-1.5 text-xs text-slate-400 hover:text-white transition"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center gap-1.5"
          >
            Launch Comparison →
          </button>
        </div>
      </div>

      {/* 4. Comparison Directory Selection Modal (Screenshot_6 Error Fixed) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0c101b] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 max-h-[85vh] flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">Select 2 to 4 Tools to Compare</h3>
                  <p className="text-xs text-slate-400">
                    Check or uncheck tools from the catalog to build your custom head-to-head benchmark matrix.
                  </p>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
                >
                  ✕
                </button>
              </div>

              {/* Tool Selection Checkbox Matrix */}
              <div className="overflow-y-auto max-h-[50vh] space-y-2 mt-4 pr-1">
                {tools.map((t) => {
                  const isChecked = stagedSlugs.includes(t.slug);
                  return (
                    <label
                      key={t.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                        isChecked
                          ? 'bg-indigo-600/15 border-indigo-500/50 text-white'
                          : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleStage(t.slug)}
                          className="rounded border-slate-700 text-indigo-600 focus:ring-0"
                        />
                        <div>
                          <span className="text-sm font-semibold text-white">{t.name}</span>
                          <span className="text-[11px] text-slate-400 block">{t.category}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-amber-400">★ {t.rating}</span>
                        <span className="text-emerald-400">{t.pricing_type}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center mt-4">
              <span className="text-xs text-slate-400">
                {stagedSlugs.length} of 4 selected (min 2 required)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800"
                >
                  Cancel
                </button>
                <Link
                  href={`/alternatives/${stagedSlugs[0] || 'chatgpt'}`}
                  onClick={() => setModalOpen(false)}
                  className={`px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition ${
                    stagedSlugs.length < 2 ? 'opacity-50 pointer-events-none' : ''
                  }`}
                >
                  View Head-to-Head Matrix →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}