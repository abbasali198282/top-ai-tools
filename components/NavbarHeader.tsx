'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function NavbarHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    website_url: '',
    category: 'Coding Agents',
    description: '',
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/tools/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit tool.');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        website_url: '',
        category: 'Coding Agents',
        description: '',
      });

      setTimeout(() => {
        setSubmitted(false);
        setSubmitModalOpen(false);
      }, 3000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center border-b border-slate-800/50">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 text-white font-black text-lg">
            âš¡
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">Top AI Tools</span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#1c2438] text-indigo-300 border border-indigo-500/30">
                1,000+ INDEXED
              </span>
            </div>
            <p className="text-[11px] text-slate-400">The Authority Directory & Benchmark</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
          <Link href="/tools" className="hover:text-cyan-400 transition">
            Directory
          </Link>
          <Link href="/top-50" className="hover:text-amber-400 flex items-center gap-1 transition">
            <span className="text-amber-400 font-bold">â˜…</span> Top 50
          </Link>
          <Link href="/new-launches" className="hover:text-emerald-400 flex items-center gap-1.5 transition">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            New Launched AI
          </Link>
          <Link href="/articles" className="hover:text-cyan-400 flex items-center gap-1.5 transition">
            <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider rounded bg-cyan-500/20 text-cyan-400 font-bold">
              New
            </span>
            Articles & Benchmarks
          </Link>
          <Link href="/news" className="hover:text-cyan-400 transition">
            News
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSubmitModalOpen(true)}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
          >
            <span className="text-sm font-black">+</span> Submit Tool
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open directory navigation"
            className="p-2 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-xl cursor-pointer hover:bg-slate-800 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Drawer Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="w-80 max-w-full bg-[#0b0f19] border-l border-slate-800 p-6 flex flex-col justify-between h-full shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-5 border-b border-slate-800">
                <span className="font-bold text-white text-base">Directory Navigation</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
                >
                  âœ•
                </button>
              </div>

              <div className="mt-6 space-y-2 text-sm">
                <Link
                  href="/tools"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium"
                >
                  âš¡ Complete Directory
                </Link>
                <Link
                  href="/top-50"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 font-semibold"
                >
                  <span>â˜… Top 50 Leaderboard</span>
                  <span className="text-[10px] bg-amber-500/20 px-2 py-0.5 rounded-full uppercase">Ranked</span>
                </Link>
                <Link
                  href="/new-launches"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold"
                >
                  <span>ðŸš€ New Launched AI</span>
                  <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded-full uppercase">Latest 10</span>
                </Link>
                <Link
                  href="/articles"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-semibold"
                >
                  <span>ðŸ“š Articles & Research</span>
                  <span className="text-[10px] bg-cyan-500/20 px-2 py-0.5 rounded-full uppercase">Live</span>
                </Link>
                <Link
                  href="/news"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  ðŸ“° Breaking AI News & Archives
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  ðŸ›¡ï¸ Editorial Methodology
                </Link>
                <Link
                  href="/privacy-policy"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  ðŸ“„ Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl hover:bg-slate-800 text-slate-300"
                >
                  ðŸ“‹ Terms of Service
                </Link>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 text-xs text-slate-500">
              Â© 2026 Top AI Tools Directory
            </div>
          </div>
        </div>
      )}

      {/* Submit Tool Modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0c101b] border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Submit an AI Tool</h3>
                <p className="text-xs text-slate-400">List software for instant indexation & benchmark testing.</p>
              </div>
              <button
                type="button"
                onClick={() => setSubmitModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
              >
                âœ•
              </button>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-2">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  âœ“
                </div>
                <h4 className="text-white font-bold text-base">Submission Published!</h4>
                <p className="text-slate-400 text-xs">Your listing has been added to New Launches and the Directory.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
                    {errorMessage}
                  </div>
                )}
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tool / Model Name *</label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Claude 3.7, Devin, Replit Agent"
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Official Website URL *</label>
                  <input
                    required
                    type="url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Primary Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-300 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Coding Agents">Coding Agents</option>
                    <option value="LLMs & Reasoning">LLMs & Reasoning</option>
                    <option value="Image Generation">Image Generation</option>
                    <option value="Video Generation">Video Generation</option>
                    <option value="Audio & Voice">Audio & Voice</option>
                    <option value="Productivity">Productivity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Short Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Core architecture, benchmark claims, and key features..."
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(false)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 cursor-pointer transition"
                  >
                    {loading ? 'Publishing...' : 'Submit Listing â†’'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
