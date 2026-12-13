import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import { getAllArticles } from '@/lib/article-store';
import { socialMeta } from '@/lib/seo';

const ARTICLES_TITLE = 'AI, Tech & World Research Articles 2026';
const ARTICLES_DESCRIPTION =
  'Original, sourced analysis of AI, new technology, laptops, coding and the wider world. Every dispatch cites its reporting, images and books, and links to the primary sources.';

export const metadata: Metadata = {
  title: ARTICLES_TITLE,
  description: ARTICLES_DESCRIPTION,
  alternates: {
    canonical: 'https://www.topai-tools.org/articles',
  },
  ...socialMeta({ title: ARTICLES_TITLE, description: ARTICLES_DESCRIPTION, path: '/articles' }),
};

export default async function ArticlesIndexPage(props: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const resolvedParams = await Promise.resolve(props.searchParams);
  const allArticles = getAllArticles();
  const latest = allArticles[0];

  // The index renders every dispatch on one page otherwise, which made the
  // document pass half a megabyte. Pages are cut from the same sorted list.
  const PAGE_SIZE = 30;
  const totalPages = Math.max(1, Math.ceil(allArticles.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, parseInt(resolvedParams?.page || '1', 10) || 1), totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const articles = allArticles.slice(startIndex, startIndex + PAGE_SIZE);

  const pageHref = (page: number) => (page === 1 ? '/articles' : `/articles?page=${page}`);

  const visiblePages: number[] = [];
  const firstPage = Math.max(1, currentPage - 2);
  const lastPage = Math.min(totalPages, firstPage + 4);
  for (let i = firstPage; i <= lastPage; i += 1) visiblePages.push(i);

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="border-b border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            Research Desk • {allArticles.length} {allArticles.length === 1 ? 'dispatch' : 'dispatches'} • Sources cited on every page
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            AI, Tech &amp; World Research Articles
          </h1>
          <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
            Long-form analysis written for people who want the details, not the press release. Each
            dispatch starts from named reporting, links to the original sources, credits the images
            it uses, and lists the books behind its context. Nothing is published without a working
            source link.
          </p>
          {latest && (
            <p className="text-[11px] font-mono text-slate-500">
              Latest dispatch: {new Date(latest.publishedAt).toUTCString()}
            </p>
          )}
        </header>

        {allArticles.length === 0 ? (
          <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-10 text-center space-y-3">
            <h2 className="text-lg font-black text-white">The first research dispatch is in preparation</h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              A story is only published here once its reporting, images and book references have
              been checked. Until then the desk stays empty rather than filling the page with
              unsourced copy.
            </p>
            <Link href="/news" className="inline-block text-xs font-bold text-cyan-400 hover:text-cyan-300">
              Read the live wire in the meantime →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#0b101b] border border-slate-800 hover:border-indigo-500/40 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition group"
              >
                <div>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block relative w-full h-52 bg-slate-900 overflow-hidden border-b border-slate-800"
                  >
                    <img
                      src={article.heroImage}
                      alt={article.title}
                      width={1200}
                      height={630}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                    />
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
                        {article.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-950/90 text-cyan-400 border border-cyan-500/30">
                        {article.wordCount.toLocaleString()} words
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span className="text-emerald-400 font-bold">Research Desk</span>
                      <span>
                        {new Date(article.publishedAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    <Link href={`/articles/${article.slug}`}>
                      <h2 className="text-base font-bold text-white group-hover:text-cyan-400 transition leading-snug">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 flex items-center justify-between border-t border-slate-800/60">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
                  >
                    Read the analysis →
                  </Link>
                  <span className="text-[11px] font-mono text-slate-500">{article.readingTime}</span>
                </div>
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 ? (
          <nav className="flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-slate-800/60" aria-label="Article pages">
            {currentPage > 1 ? (
              <Link href={pageHref(currentPage - 1)} className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition">
                ← Prev
              </Link>
            ) : null}
            {visiblePages.map((pageNumber) => (
              <Link
                key={pageNumber}
                href={pageHref(pageNumber)}
                className={
                  pageNumber === currentPage
                    ? 'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                    : 'w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800'
                }
              >
                {pageNumber}
              </Link>
            ))}
            {currentPage < totalPages ? (
              <Link href={pageHref(currentPage + 1)} className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 transition">
                Next →
              </Link>
            ) : null}
          </nav>
        ) : null}
      </main>
    </div>
  );
}
