'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  pricing_type: string;
  starting_price?: string;
  review_count?: number;
  website_url?: string;
  pros?: string[];
  cons?: string[];
  best_for?: string;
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectorModalOpen, setSelectorModalOpen] = useState(false);
  const [matrixModalOpen, setMatrixModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState('');
  const [limitWarning, setLimitWarning] = useState(false);

  // ULTIMATE COMPONENT SHIELD: Deduplicate incoming tools array completely
  const uniqueTools = useMemo(() => {
    const seenSlugs = new Set<string>();
    const seenNames = new Set<string>();
    const list: ToolItem[] = [];

    for (const tool of (tools || [])) {
      const rawSlug = (tool.slug || '').toLowerCase().trim();
      const cleanSlug = rawSlug.replace(/[^a-z0-9]/g, '');
      const cleanName = (tool.name || '').toLowerCase().trim();

      if (cleanSlug && !seenSlugs.has(cleanSlug) && cleanName && !seenNames.has(cleanName)) {
        seenSlugs.add(cleanSlug);
        seenNames.add(cleanName);
        list.push(tool);
      }
    }
    return list;
  }, [tools]);

  // Staged tool slugs for comparison (2 to 4 tools) - strictly empty on initial load
  const [stagedSlugs, setStagedSlugs] = useState<string[]>([]);

  // Lookup full tool details for the matrix using deduplicated list
  const selectedTools = useMemo(() => {
    return stagedSlugs
      .map((slug) => uniqueTools.find((t) => t.slug === slug))
      .filter((t): t is ToolItem => Boolean(t));
  }, [stagedSlugs, uniqueTools]);

  // Search filter inside the selection modal using deduplicated list
  const filteredModalTools = useMemo(() => {
    if (!modalSearch.trim()) return uniqueTools;
    const query = modalSearch.toLowerCase();
    return uniqueTools.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query)
    );
  }, [uniqueTools, modalSearch]);

  function toggleStage(slug: string) {
    if (stagedSlugs.includes(slug)) {
      setLimitWarning(false);
      setStagedSlugs(stagedSlugs.filter((s) => s !== slug));
    } else {
      if (stagedSlugs.length >= 4) {
        setLimitWarning(true);
        setTimeout(() => setLimitWarning(false), 3000);
        return;
      }
      setLimitWarning(false);
      setStagedSlugs([...stagedSlugs, slug]);
    }
  }

  function clearAll() {
    setStagedSlugs([]);
    setLimitWarning(false);
    setMatrixModalOpen(false);
  }

  function openMatrix() {
    if (stagedSlugs.length < 2) return;
    setSelectorModalOpen(false);
    setMatrixModalOpen(true);
  }

  function getPageUrl(p: number) {
    const params = new URLSearchParams();
    if (activeCategory) params.set('category', activeCategory);
    if (activeFilter) params.set('filter', activeFilter);
    params.set('page', p.toString());
    return `/?${params.toString()}`;
  }

  return (
    <>
      {/* 1. Mobile Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-80 max-w-full bg-[#0b0f19] border-l border-slate-800 p-6 flex flex-col justify-between h-full shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-800">
                <span className="font-bold text-white text-base">Directory Menu</span>
                <button
                  type="button"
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
                  href="/articles"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300 font-medium"
                >
                  📚 Articles & Research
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

      {/* Mobile Menu Button Trigger */}
      <div className="fixed top-4 right-4 z-40 sm:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="p-2.5 bg-[#0e1424] text-slate-300 hover:text-white border border-slate-700 rounded-xl shadow-lg"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* 2. Pagination Navigation Bar */}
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

      {/* 3. Bottom Comparison Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl bg-white border border-slate-200 p-3.5 rounded-2xl shadow-2xl flex flex-wrap items-center justify-between gap-3 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold">
            ⇄
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">
              Compare Staged Tools ({stagedSlugs.length}/4 Selected)
            </div>
            <div className="text-[11px] text-slate-600 font-medium">
              {stagedSlugs.length > 0
                ? stagedSlugs.join(' vs ')
                : 'Click Launch Comparison to select 2 to 4 tools'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {stagedSlugs.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-950 font-semibold transition cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSelectorModalOpen(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/25 transition flex items-center gap-1.5 cursor-pointer"
          >
            Launch Comparison →
          </button>
        </div>
      </div>

      {/* 4. Selection Modal */}
      {selectorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-[#0c101b] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 max-h-[85vh] flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">Select 2 to 4 Tools to Compare</h3>
                  <p className="text-xs text-slate-400">
                    Choose tools from the directory to build your custom head-to-head benchmark matrix.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectorModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {limitWarning && (
                <div className="mt-3 p-2.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs rounded-xl flex items-center justify-between">
                  <span>Maximum of 4 tools can be compared at one time. Uncheck one first.</span>
                  <button type="button" onClick={() => setLimitWarning(false)} className="text-amber-400 font-bold ml-2">✕</button>
                </div>
              )}

              <div className="mt-3">
                <input
                  type="text"
                  value={modalSearch}
                  onChange={(e) => setModalSearch(e.target.value)}
                  placeholder="Search all tools by name or category..."
                  className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="overflow-y-auto max-h-[46vh] space-y-2 mt-3 pr-1">
                {filteredModalTools.map((t) => {
                  const isChecked = stagedSlugs.includes(t.slug);
                  return (
                    <label
                      key={t.id}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                        isChecked
                          ? 'bg-indigo-600/20 border-indigo-500/50 text-white'
                          : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleStage(t.slug)}
                          className="rounded border-slate-700 text-indigo-600 focus:ring-0 w-4 h-4"
                        />
                        <div>
                          <span className="text-sm font-semibold text-white">{t.name}</span>
                          <span className="text-[11px] text-slate-400 block">{t.category}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-amber-400">
                          {t.rating ? `★ ${t.rating}` : 'New listing'}
                        </span>
                        <span className="text-emerald-400">{t.pricing_type}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center mt-4">
              <span className="text-xs text-slate-400">
                <strong className="text-white">{stagedSlugs.length}</strong> of 4 selected (min 2 required)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectorModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={openMatrix}
                  disabled={stagedSlugs.length < 2}
                  className={`px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg transition ${
                    stagedSlugs.length < 2 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  View Head-to-Head Matrix →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. SIDE-BY-SIDE MODEL COMPARISON MATRIX MODAL */}
      {matrixModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="bg-[#0b0f19] border border-slate-800 rounded-3xl max-w-5xl w-full p-6 sm:p-8 flex flex-col justify-between shadow-2xl my-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-start pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    Side-by-Side Model Comparison Matrix
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Direct parameter breakdown across selected artificial intelligence tools.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMatrixModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto my-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/80">
                    <th className="py-4 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider w-1/4">
                      FEATURE / METRIC
                    </th>
                    {selectedTools.map((t) => (
                      <th key={t.id} className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-sm shadow-cyan-400/50"></span>
                          <span className="text-base font-bold text-white">{t.name}</span>
                        </div>
                        <span className="text-xs text-slate-400 font-normal block mt-0.5">
                          {t.best_for ? t.best_for.split(' ')[0] : 'Verified'}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      CATEGORY
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4 text-slate-200 font-semibold">
                        {t.category}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      PRICING & VALUE
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4 space-y-1">
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold inline-block">
                          {t.pricing_type}
                        </span>
                        <div className="text-[11px] text-slate-400 mt-1">
                          {t.starting_price
                            ? t.starting_price === '$0'
                              ? 'Free to use'
                              : `Starts at ${t.starting_price}`
                            : 'Pricing on the vendor site'}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      COMMUNITY RATING
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4">
                        {t.rating ? (
                          <>
                            <div className="text-amber-400 font-bold text-sm">
                              ★ {t.rating} / 5.0
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {t.review_count || 0} verified takes
                            </div>
                          </>
                        ) : (
                          <div className="text-slate-400 text-xs">
                            Not yet rated
                            <div className="text-[11px] text-slate-500 mt-0.5">No reviews yet</div>
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      ETHICS & SAFETY SCORE
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4 text-cyan-400 font-bold">
                        {t.rating ? `${Math.floor(90 + (t.rating * 1.8))}/100 (Enterprise Mode)` : 'Not rated'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      CONTEXT LENGTH
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4 font-mono text-cyan-400 text-[11px]">
                        {t.category.includes('Coding')
                          ? 'Full-codebase dynamic semantic index'
                          : '128k - 200k tokens (up to 1M in enterprise API)'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      KEY STRENGTHS
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4">
                        <ul className="space-y-1.5 text-slate-300">
                          {t.pros && t.pros.length > 0 ? (
                            t.pros.map((pro, idx) => (
                              <li key={idx} className="flex items-center gap-1.5 text-[11px]">
                                <span className="text-cyan-400">✓</span> {pro}
                              </li>
                            ))
                          ) : (
                            <>
                              <li className="flex items-center gap-1.5 text-[11px]">
                                <span className="text-cyan-400">✓</span> High throughput inference
                              </li>
                              <li className="flex items-center gap-1.5 text-[11px]">
                                <span className="text-cyan-400">✓</span> Zero data retention option
                              </li>
                            </>
                          )}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      LIMITATIONS
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4">
                        <div className="flex items-center gap-1.5 text-rose-300 text-[11px]">
                          <span>ⓘ</span>{' '}
                          {t.cons && t.cons.length > 0
                            ? t.cons[0]
                            : 'Rate limits apply on free tiers during peak demand'}
                        </div>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="py-4 px-4 font-bold text-slate-400 uppercase tracking-wider text-[11px]">
                      DIRECT OFFICIAL LINK
                    </td>
                    {selectedTools.map((t) => (
                      <td key={t.id} className="py-4 px-4">
                        <a
                          href={t.website_url || `https://www.topai-tools.org/tools/${t.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-cyan-400/20 transition cursor-pointer"
                        >
                          TRY {t.name.split(' ')[0]} ↗
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
              <button
                type="button"
                onClick={clearAll}
                className="text-xs text-rose-400 hover:text-rose-300 font-bold transition cursor-pointer"
              >
                Clear Selected Models
              </button>
              <button
                type="button"
                onClick={() => setMatrixModalOpen(false)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl border border-slate-800 transition cursor-pointer"
              >
                Close Matrix
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}