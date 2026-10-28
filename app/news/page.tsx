import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import LiveNewsTicker from '@/components/LiveNewsTicker';
import { fetchLiveNewsFeed } from '@/lib/news-engine';

export const revalidate = 300; // Auto-refresh every 5 minutes

export const metadata: Metadata = {
  title: 'Live AI News Wire, Product Launches & Workflow Reviews (superhuman.ai) 2026',
  description: 'Real-time AI breaking news ticker refreshed every 5 minutes. Every headline generates a full 1,200+ word story with video demos, auto labels, instant reply, split inbox analysis, and client comments.',
  alternates: {
    canonical: 'https://www.topai-tools.org/news',
  },
};

export default async function NewsIndexPage() {
  const stories = await fetchLiveNewsFeed();

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <LiveNewsTicker />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="border-b border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            ● Live AI Newsroom • Refreshes Every 5 Minutes • {stories.length} Active Full Stories
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking AI News &amp; Live Wire (superhuman.ai)
          </h1>
          <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
            Every live ticker headline automatically generates a complete 1,200+ word story featuring video walkthroughs, original source links, high-readability workflow analysis (auto labels, instant reply, split inbox), and open client comments.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => (
            <article
              key={story.id}
              className="bg-[#0b101b] border border-slate-800 hover:border-cyan-500/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition group"
            >
              <div>
                <Link href={`/news/${story.id}`} className="block relative w-full h-52 bg-slate-900 overflow-hidden border-b border-slate-800">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                  />
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
                      {story.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-950/90 text-cyan-400 border border-cyan-500/30">
                      ▶ Video + 1,280 Words
                    </span>
                  </div>
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="text-emerald-400 font-bold">{story.sourceName}</span>
                    <span>{new Date(story.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>

                  <Link href={`/news/${story.id}`}>
                    <h2 className="text-base font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                      {story.title}
                    </h2>
                  </Link>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {story.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4 pt-4">
                <Link
                  href={`/news/${story.id}`}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
                >
                  Read Full Story &amp; Comments →
                </Link>
                <a
                  href={story.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-slate-400 hover:text-white underline"
                >
                  Source ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}