import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NavbarHeader from '@/components/NavbarHeader';
import NewsComments from '@/components/NewsComments';
import { getCachedLiveNewsFeed, getNewsStoryById, isNewsStoryIndexable } from '@/lib/news-engine';
import { clampSeoTitle } from '@/lib/seo';

// Prerender the stories on the wire at build. A published story does not change,
// so the page ships static and the hourly deploy refreshes the set.
export async function generateStaticParams() {
  const stories = await getCachedLiveNewsFeed();
  return stories.map((story) => ({ id: story.id }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const story = await getNewsStoryById(id);

  if (!story) {
    return { title: 'Story not found | Top AI Tools' };
  }

  return {
    title: { absolute: clampSeoTitle(`${story.title} — ${story.sourceName}`) },
    description: story.summary,
    keywords: story.seoKeywords,
    // Stories from retired desks and headline-only feed items stay readable but
    // are kept out of the index, so they cannot outnumber the tool pages again.
    robots: isNewsStoryIndexable(story)
      ? undefined
      : { index: false, follow: true },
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

  // Feed items rotate out after their news cycle. Redirecting them to /news
  // made Search Console report every expired story as "Page with redirect",
  // so retry validation forever; a 404 lets Google drop the URL cleanly.
  if (!story) notFound();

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

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/news"
              className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
            >
              ← Back to the news wire
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-full">
              <span>{story.readabilityScore}</span>
              <span>•</span>
              <span>{story.wordCount > 0 ? `${story.wordCount} words from the publisher` : 'Headline only'}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white uppercase tracking-wider">
              {story.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Published by <strong className="text-white">{story.sourceName}</strong> •{' '}
              {new Date(story.publishedAt).toLocaleString()}
            </span>
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition"
            >
              Open Original Report ({story.sourceName}) ↗
            </a>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {story.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
            {story.summary}
          </p>
        </header>

        <figure className="relative w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="w-full h-72 sm:h-96">
            <img
              src={story.image}
              alt={story.title}
              width={1200}
              height={630}
              loading="eager"
              className="w-full h-full object-cover block"
            />
          </div>
          <figcaption className="px-4 py-2 text-[11px] font-mono text-slate-400 bg-[#0b101b] border-t border-slate-800">
            {story.imageCredit
              ? `${story.imageCredit} — the publisher supplied no artwork for this item.`
              : `Image supplied by ${story.sourceName}.`}
          </figcaption>
        </figure>

        {story.videoUrl && (
          <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <span className="text-cyan-400">▶</span> Video published with this report ({story.targetDomain})
              </h2>
              <span className="text-xs font-mono text-slate-400">Embedded from source</span>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              <iframe
                src={story.videoUrl}
                title={`${story.title} video`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {story.gallery.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-white">
                More images from the original report
              </h2>
              <span className="text-xs font-mono text-slate-400">{story.sourceName}</span>
            </div>
            <div
              className={`grid gap-3 ${
                story.gallery.length === 1
                  ? 'grid-cols-1'
                  : story.gallery.length === 2
                    ? 'grid-cols-2'
                    : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {story.gallery.map((image, index) => (
                <figure
                  key={image.url}
                  className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900"
                >
                  <a
                    href={story.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block relative overflow-hidden group ${
                      story.gallery.length === 1 ? 'aspect-video' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={
                        image.caption ||
                        `${story.title} — image ${index + 1} published by ${story.sourceName}`
                      }
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </a>
                  {image.caption && (
                    <figcaption className="px-3 py-2 text-[11px] leading-snug text-slate-400 border-t border-slate-800">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
            <p className="text-[11px] font-mono text-slate-500">
              Images {story.sourceName} published with this report. Click one to open the source.
            </p>
          </section>
        )}

        <article className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-10 text-slate-200 text-sm sm:text-base leading-relaxed shadow-2xl">
          {story.sections.length === 0 && (
            <p className="text-slate-300 leading-relaxed">
              This desk publishes headline-only briefs, so no article text came with the feed.
              The headline above is the publisher&apos;s own wording; open the original report below
              to read the full story on {story.targetDomain}.
            </p>
          )}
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

          <div className="p-5 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Original Source Attribution
              </div>
              <div className="text-sm font-bold text-white mt-0.5">
                Published via {story.sourceName} • Source domain: {story.targetDomain}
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

        <NewsComments storyId={story.id} initialComments={story.initialComments} />
      </main>
    </div>
  );
}