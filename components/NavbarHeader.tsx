'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function NavbarHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-800/80 bg-[#07090e]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Consistent Brand Logo & Energy Icon matching Homepage */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-5 h-5 fill-current text-white"
              viewBox="0 0 24 24"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-black tracking-tight text-white group-hover:text-cyan-400 transition">
                Top AI Tools 2026
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-wider">
                1,032 Indexed
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium hidden sm:block">
              The Authority Directory & Empirical Benchmark
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-semibold text-slate-300">
          <Link href="/tools" className="hover:text-cyan-400 transition">
            Directory
          </Link>
          <Link href="/top-50" className="hover:text-amber-400 text-amber-400 flex items-center gap-1 transition">
            ★ Top 50 2026
          </Link>
          <Link href="/tools?filter=new" className="hover:text-emerald-400 flex items-center gap-1.5 transition">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            New Launched AI
          </Link>
          <Link href="/news" className="hover:text-cyan-400 transition flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-cyan-500/20 text-cyan-300">
              NEW
            </span>
            Articles & Benchmarks
          </Link>
          <Link href="/news" className="hover:text-white transition">
            News
          </Link>
        </nav>

        {/* Right Action & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/submit"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#00e599] text-black hover:bg-[#00c985] shadow-lg shadow-[#00e599]/20 transition flex items-center gap-1.5"
          >
            <span>+</span> Submit Tool
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Clean UTF-8 Characters */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#090d16] px-4 py-4 space-y-2 text-xs font-semibold text-slate-200">
          <Link
            href="/tools"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800 text-slate-200"
          >
            ⚡ Complete Directory
          </Link>
          <Link
            href="/top-50"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300"
          >
            <span>★ Top 50 2026 Leaderboard</span>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
              Ranked
            </span>
          </Link>
          <Link
            href="/tools?filter=new"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
          >
            <span>🚀 New Launched AI</span>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
              Latest 10
            </span>
          </Link>
          <Link
            href="/news"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"
          >
            <span>📑 Articles & Research</span>
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400">
              Live
            </span>
          </Link>
          <Link
            href="/news"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            📰 Breaking AI News & Archives
          </Link>
          <Link
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            📋 Editorial Methodology
          </Link>
          <Link
            href="/privacy"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            🔒 Privacy Policy
          </Link>
          <Link
            href="/terms"
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-400"
          >
            ⚖ Terms of Service
          </Link>
        </div>
      )}
    </header>
  );
}
