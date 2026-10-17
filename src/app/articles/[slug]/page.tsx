import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: article } = await supabase
    .from('articles')
    .select('title, meta_description, excerpt, published_at, category')
    .eq('slug', slug)
    .single();

  if (!article) return {};

  return {
    title: `${article.title} | Top AI Tools`,
    description: article.meta_description || article.excerpt,
    alternates: {
      canonical: `https://www.topai-tools.org/articles/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.meta_description,
      url: `https://www.topai-tools.org/articles/${slug}`,
      type: 'article',
      publishedTime: article.published_at,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!article) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.meta_description || article.excerpt,
    datePublished: article.published_at,
    author: {
      '@type': article.is_ai_generated ? 'Organization' : 'Person',
      name: article.author_name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Top AI Tools',
      url: 'https://www.topai-tools.org',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.topai-tools.org/articles/${slug}`,
    },
  };

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-3xl mx-auto space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-cyan-400 transition">Articles</Link>
          <span>/</span>
          <span className="text-slate-300 truncate max-w-xs">{article.title}</span>
        </nav>

        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold">
              {article.category}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">
              {new Date(article.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">{article.read_time}</span>
            {article.is_ai_generated && (
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-bold">
                ⚡ Automated Technical Audit
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center font-bold text-xs text-white">
              {article.author_name.charAt(0)}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">{article.author_name}</div>
              <div className="text-[11px] text-slate-400">{article.author_role}</div>
            </div>
          </div>
        </header>

        <div className="p-4 rounded-2xl bg-[#0b0f19] border border-slate-800 text-xs text-slate-300 leading-relaxed shadow-lg">
          <strong className="text-emerald-400 font-semibold">(Seo Experts Says : </strong>
          Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
        </div>

        <div
          className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-black [&>h2]:text-white [&>h2]:mt-8 [&>h2]:border-b [&>h2]:border-slate-800 [&>h2]:pb-2 [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-slate-200 [&>p]:leading-7 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>blockquote]:border-l-2 [&>blockquote]:border-cyan-400 [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-slate-400 [&>table]:w-full [&>table]:border-collapse [&>table]:my-6 [&>table_th]:border-b [&>table_th]:border-slate-800 [&>table_th]:p-3 [&>table_th]:text-left [&>table_th]:text-xs [&>table_th]:font-bold [&>table_th]:text-slate-300 [&>table_td]:p-3 [&>table_td]:border-b [&>table_td]:border-slate-800/60 [&>table_td]:text-xs [&>table_td]:text-slate-400"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="pt-8 border-t border-slate-800 flex justify-between items-center">
          <Link
            href="/articles"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-xl border border-slate-800 transition"
          >
            ← Back to Articles Hub
          </Link>
          <Link
            href="/articles/new"
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition"
          >
            + Publish New Article
          </Link>
        </div>
      </article>
    </main>
  );
}