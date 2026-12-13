import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NavbarHeader from '@/components/NavbarHeader';
import { getAllArticles, getArticleBySlug, getRelatedArticles } from '@/lib/article-store';
import { clampSeoTitle } from '@/lib/seo';
import { getLocalImageSize } from '@/lib/image-dimensions';

// YouTube serves X-Frame-Options: SAMEORIGIN on /watch pages, so only the
// /embed/ form will render inside an iframe.
function toEmbedSrc(url: string) {
  const watch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  return watch ? `https://www.youtube.com/embed/${watch[1]}` : url;
}

// Articles are immutable once committed, so they ship as static pages and
// refresh with the hourly deploy instead of writing to the ISR cache.
interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article not found | Top AI Tools' };

  return {
    title: { absolute: clampSeoTitle(article.metaTitle || article.title) },
    description: article.metaDescription || article.summary,
    keywords: article.tags,
    alternates: { canonical: `https://www.topai-tools.org/articles/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.metaDescription || article.summary,
      url: `https://www.topai-tools.org/articles/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      images: [{ url: article.heroImage, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: [article.heroImage],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug, article.category, 3);
  const published = new Date(article.publishedAt).toISOString();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // These are evergreen explainers, not news. NewsArticle markup on a
        // 2,000-word guide that never goes out of date sends the wrong signal.
        '@type': 'TechArticle',
        headline: article.title,
        description: article.summary,
        image: [article.heroImage],
        datePublished: published,
        dateModified: article.updatedAt || published,
        articleSection: article.category,
        keywords: article.tags.join(', '),
        wordCount: article.wordCount,
        author: {
          '@type': 'Organization',
          name: 'Top AI Tools Research Desk',
          url: 'https://www.topai-tools.org/about',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Top AI Tools',
          url: 'https://www.topai-tools.org',
        },
        mainEntityOfPage: `https://www.topai-tools.org/articles/${article.slug}`,
        citation: article.sources.map((source) => ({
          '@type': 'CreativeWork',
          name: source.name,
          url: source.url,
        })),
      },
      ...(article.faq.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: article.faq.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]
        : []),
    ],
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
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <Link href="/articles" className="text-cyan-400 hover:text-cyan-300 transition">Research Articles</Link>
            <span>/</span>
            <span className="text-slate-500 truncate max-w-[220px]">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Published {new Date(article.publishedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}{' '}
              • {article.readingTime} • {article.wordCount.toLocaleString()} words • {article.sources.length} cited sources
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
            {article.summary}
          </p>
        </header>

        <figure className="relative w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="w-full h-72 sm:h-96">
            <img
              src={article.heroImage}
              alt={article.title}
              width={1200}
              height={630}
              loading="eager"
              className="w-full h-full object-cover block"
            />
          </div>
          <figcaption className="px-4 py-2 text-[11px] font-mono text-slate-400 bg-[#0b101b] border-t border-slate-800">
            {article.heroImageSourceUrl ? (
              <>
                {article.heroImageCredit} —{' '}
                <a
                  href={article.heroImageSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  view at source ↗
                </a>
              </>
            ) : (
              article.heroImageCredit
            )}
          </figcaption>
        </figure>

        {article.keyFacts.length > 0 && (
          <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <h2 className="text-lg font-black text-white tracking-tight">Key facts at a glance</h2>
            <dl className="divide-y divide-slate-800/70 text-sm">
              {article.keyFacts.map((fact, index) => (
                <div key={index} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-slate-400 font-semibold">{fact.label}</dt>
                  <dd className="sm:col-span-2 text-slate-200">
                    {fact.value}
                    {fact.source && (
                      <span className="block text-[11px] font-mono text-slate-500 mt-0.5">
                        {fact.source}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <article className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-10 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          {article.sections.map((section, index) => (
            <section key={index} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight border-b border-slate-800/80 pb-2">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIndex) => {
                if (typeof paragraph === 'string') {
                  return (
                    <p key={pIndex} className="leading-relaxed text-slate-300">
                      {paragraph}
                    </p>
                  );
                }
                if (paragraph.type === 'image') {
                  const size = getLocalImageSize(paragraph.url);
                  return (
                    <figure key={pIndex} className="space-y-1.5">
                      <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                        <img
                          src={paragraph.url}
                          alt={paragraph.caption || section.heading}
                          width={size?.width}
                          height={size?.height}
                          loading="lazy"
                          className="w-full h-auto block"
                        />
                      </div>
                      {(paragraph.caption || paragraph.credit) && (
                        <figcaption className="text-[11px] font-mono text-slate-400 px-1">
                          {paragraph.caption}
                          {paragraph.credit ? <span> — {paragraph.credit}</span> : null}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                const isEmbed = /youtube\.com|youtu\.be|vimeo\.com/i.test(paragraph.url);
                return (
                  <figure key={pIndex} className="space-y-1.5">
                    {isEmbed ? (
                      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                        <iframe
                          src={toEmbedSrc(paragraph.url)}
                          title={paragraph.title || section.heading}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <video
                        src={paragraph.url}
                        controls
                        className="w-full rounded-2xl border border-slate-800 bg-slate-950"
                      />
                    )}
                    {(paragraph.title || paragraph.credit) && (
                      <figcaption className="text-[11px] font-mono text-slate-400 px-1">
                        {paragraph.title}
                        {paragraph.credit ? <span> — {paragraph.credit}</span> : null}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-2 text-xs sm:text-sm text-slate-200">
                  {section.bullets.map((bullet, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {article.videoUrl && (
          <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <span className="text-cyan-400">▶</span> {article.videoTitle || 'Video published with this story'}
              </h2>
              {article.videoCredit && (
                <span className="text-xs font-mono text-slate-400">{article.videoCredit}</span>
              )}
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              <iframe
                src={article.videoUrl}
                title={article.videoTitle || `${article.title} video`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {article.books.length > 0 && (
          <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <h2 className="text-lg font-black text-white tracking-tight">Books behind the context</h2>
            <ul className="space-y-3 text-sm">
              {article.books.map((book, index) => (
                <li key={index} className="border-l-2 border-indigo-500/60 pl-4">
                  <div className="font-bold text-slate-100">
                    {book.link ? (
                      <a
                        href={book.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cyan-400 transition"
                      >
                        {book.title}
                      </a>
                    ) : (
                      book.title
                    )}
                    {book.year ? ` (${book.year})` : ''}
                  </div>
                  <div className="text-xs text-slate-400">{book.author}</div>
                  {book.note && <p className="text-xs text-slate-400 mt-1">{book.note}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-lg font-black text-white tracking-tight">Sources used for this dispatch</h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
            {article.sources.map((source, index) => (
              <li key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline break-words"
                >
                  {source.name}
                </a>
              </li>
            ))}
          </ol>
          <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
            This article is original analysis and synthesis. Facts, figures and quotations are
            attributed to the sources above. Images remain the property of their publishers and are
            credited in the caption.
          </p>
        </section>

        {article.faq.length > 0 && (
          <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <h2 className="text-xl font-black text-white tracking-tight">Questions readers ask</h2>
            <div className="space-y-4">
              {article.faq.map((item, index) => (
                <div key={index} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-white">{item.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {article.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">Topics:</span>
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {related.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-black text-white">More from the research desk</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/articles/${item.slug}`}
                  className="bg-[#0b101b] border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 space-y-2 transition"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {item.category}
                  </span>
                  <div className="text-sm font-bold text-white leading-snug">{item.title}</div>
                  <div className="text-[11px] font-mono text-slate-500">{item.readingTime}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/articles" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition">
            ← All research articles
          </Link>
          <Link href="/news" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            Explore the live wire →
          </Link>
        </div>
      </main>
    </div>
  );
}
