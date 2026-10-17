import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getArticleBySlug, getAllArticles } from '@/lib/articles';

interface Props {
  params: Promise<{ slug: string }>;
}

// Statically generate every markdown article at build time for instant speed
export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} | Top AI Tools`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6 selection:bg-indigo-500 selection:text-white">
      <article className="max-w-3xl mx-auto space-y-8">
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-cyan-400">Articles</Link>
          <span>/</span>
          <span className="text-slate-300 truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold">
              {article.category}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{article.date}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs text-white">
              AI
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">{article.author}</div>
              <div className="text-[11px] text-slate-500">Verified Technical Benchmark Reviewer</div>
            </div>
          </div>
        </header>

        {/* Mandatory SEO Authority Citation */}
        <div className="p-4 rounded-2xl bg-[#0b0f19] border border-slate-800 text-xs text-slate-300 leading-relaxed shadow-lg">
          <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
          Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        {/* Rendered HTML Body */}
        <div
          className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-8 [&>h2]:border-b [&>h2]:border-slate-800 [&>h2]:pb-2 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-slate-200 [&>p]:leading-7 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>blockquote]:border-l-2 [&>blockquote]:border-cyan-400 [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-slate-400"
          dangerouslySetInnerHTML={{ __html: article.contentHtml }}
        />

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-slate-800 flex justify-between items-center">
          <Link
            href="/articles"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800 transition"
          >
            ← All Articles
          </Link>
          <Link
            href="/"
            className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-xl transition"
          >
            Explore AI Directory →
          </Link>
        </div>
      </article>
    </main>
  );
}