import Link from 'next/link';
import LiveNewsTicker from '@/components/LiveNewsTicker';
import { getIndexedToolCount } from '@/lib/site-stats';

export default async function NavbarHeader() {
  const indexedCount = await getIndexedToolCount();

  return (
    <header className="sticky top-0 z-50 bg-[#06080e]/95 backdrop-blur-md border-b border-slate-800/80">
      {/* Main Navigation Bar */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-indigo-500/20">
            ⚡
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-white text-base tracking-tight group-hover:text-cyan-400 transition">
                Top AI Tools 2026
              </span>
              <span className="hidden xl:inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {indexedCount.toLocaleString()} INDEXED
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">
              Independent AI Tool Reviews &amp; Pricing
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-4 xl:gap-6">
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-3 2xl:gap-5 text-[10px] xl:text-[11px] 2xl:text-xs font-bold text-slate-300 whitespace-nowrap">
          <Link href="/tools" className="hover:text-white transition">
            AI Directory 2026
          </Link>
          <Link href="/top-50" className="text-amber-400 hover:text-amber-300 transition flex items-center gap-1">
            ★ Best AI Tools 2026
          </Link>
          <Link href="/new-launches" className="text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1">
            ● New Tools 2026
          </Link>
          <Link href="/articles" className="hidden xl:inline hover:text-cyan-400 transition items-center gap-1.5">
            <span className="hidden 2xl:inline px-1.5 py-0.5 text-[9px] rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              NEW
            </span>
            Research 2026
          </Link>
          <Link href="/news" className="hidden 2xl:inline hover:text-cyan-400 transition">
            Latest News 2026
          </Link>
          <Link href="/guides" className="text-cyan-400 hover:text-cyan-300 transition">
            Guides &amp; Pricing 2026
          </Link>
          <Link href="/alternatives" className="text-cyan-400 hover:text-cyan-300 transition">
            Alternatives 2026
          </Link>
          <Link href="/compare" className="text-fuchsia-400 hover:text-fuchsia-300 transition">
            Compare Tools
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/submit"
            className="px-3 xl:px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] xl:text-xs shadow-lg shadow-emerald-500/20 transition whitespace-nowrap"
          >
            + Submit Tool
          </Link>
        </div>
        </div>
      </div>

      {/* Global Moving Live News Ticker (Auto-updates every 5m & links each item to its full story) */}
      <LiveNewsTicker />
    </header>
  );
}