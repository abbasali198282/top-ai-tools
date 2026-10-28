import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import LiveNewsTicker from '@/components/LiveNewsTicker';
import NewsComments from '@/components/NewsComments';
import { getNewsStoryById } from '@/lib/news-engine';

export const revalidate = 300;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const story = await getNewsStoryById(id);

  return {
    title: `${story.title} - Full Review, Video & Source | Top AI Tools`,
    description: story.summary,
    keywords: story.seoKeywords,
    alternates: {
      canonical: `https://www.topai-tools.org/news/${story.id}`,
    },
    openGraph: {
      type: 'article',
      title: story.title,
      description: story.summary,
      url: `https://www.topai-tools.org/news/${story.id}`,
      images: [{ url: story.image, width: 1200, height: 630, alt: story.title }],
    },
  };
}

export default async function NewsStoryDetailPage({ params }: PageProps) {
  const { id } = await params;
  const story = await getNewsStoryById(id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: story.title,
    description: story.summary,
    image: [story.image],
    datePublished: story.publishedAt,
    dateModified: story.publishedAt,
    author: {
      '@type': 'Organization',
      name: story.sourceName,
      url: story.sourceUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Top AI Tools Live Wire',
      url: 'https://www.topai-tools.org',
    },
  };

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavbarHeader />
      <LiveNewsTicker />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Breadcrumb & Story Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/news"
              className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
            >
              ← Back to Live AI Newsroom
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-full">
              <span>✓ {story.readabilityScore}</span>
              <span>•</span>
              <span>{story.wordCount}+ Words</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white uppercase tracking-wider">
              {story.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Source: <strong className="text-white">{story.sourceName}</strong> • Synced:{' '}
              {new Date(story.publishedAt).toLocaleString()}
            </span>
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition"
            >
              Verify Original Source ({story.sourceName}) ↗
            </a>
          </div>

          {/* H1 includes exact target keyword domain per Semrush Fix #5 */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {story.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
            {story.summary}
          </p>
        </header>

        {/* High-Resolution Story Picture */}
        <figure className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img
            src={story.image}
            alt={story.title}
            loading="eager"
            className="w-full h-full object-cover block"
          />
        </figure>

        {/* Embedded Video Demo & Walkthrough Player (Semrush Fix #4) */}
        <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Live Product Demo &amp; Video Walkthrough ({story.targetDomain})
            </h2>
            <span className="text-xs font-mono text-slate-400">HD Embedded Player</span>
          </div>
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <iframe
              src={story.videoUrl}
              title={`${story.title} video demo`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        {/* Full 1,250+ Word High-Readability Story Body (Semrush Fixes #1, #2, #3) */}
        <article className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-10 text-slate-200 text-sm sm:text-base leading-relaxed shadow-2xl">
          {story.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight border-b border-slate-800 pb-2">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-cyan-300 font-medium">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Original Source Attribution Box */}
          <div className="p-5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Original Source Attribution &amp; Verification
              </div>
              <div className="text-sm font-bold text-white mt-0.5">
                Published via {story.sourceName} • Indexed for {story.targetDomain}
              </div>
            </div>
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition shrink-0"
            >
              Visit Original Source ({story.sourceName}) ↗
            </a>
          </div>
        </article>

        {/* Interactive User & Client Comments Section */}
        <NewsComments storyId={story.id} initialComments={story.initialComments} />
      </main>
    </div>
  );
}