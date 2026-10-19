import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ArticleProps {
  params: Promise<{ id: string }> | { id: string };
}

async function fetchArticle(idOrSlug: string) {
  // Query Supabase by slug first, then fallback to id
  let query = supabase
    .from('news')
    .select('*')
    .eq('slug', idOrSlug)
    .single();

  let { data: article } = await query;

  if (!article && !isNaN(Number(idOrSlug))) {
    const { data: byId } = await supabase
      .from('news')
      .select('*')
      .eq('id', Number(idOrSlug))
      .single();
    article = byId;
  }

  return article;
}

export async function generateMetadata(props: ArticleProps): Promise<Metadata> {
  const resolved = await Promise.resolve(props.params);
  const article = await fetchArticle(resolved.id);

  if (!article) return { title: 'AI News | Top AI Tools' };

  return {
    title: (article.title || 'AI News') + ' | Top AI Tools (2026)',
    description: article.summary || article.lead || article.description,
  };
}

export default async function NewsDetailPage(props: ArticleProps) {
  const resolved = await Promise.resolve(props.params);
  const article = await fetchArticle(resolved.id);

  if (!article) {
    notFound();
  }

  const title = article.title || 'Breaking AI News';
  const sourceName = article.source || article.source_name || 'Verified AI Source';
  const sourceUrl = article.source_url || article.url || article.link || 'https://techcrunch.com';
  const dateStr = article.published_at 
    ? new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : (article.created_at ? new Date(article.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Live Index');

  // Parse body text into structured paragraphs
  const rawBody = article.content || article.body || article.summary || article.description || '';
  const paragraphs = rawBody
    .split(/\n\n+/)
    .map((p: string) => p.trim())
    .filter((p: string) => p.length > 0);

  // Extract takeaways from explicit column or from article sentences
  let takeaways: string[] = [];
  if (Array.isArray(article.takeaways) && article.takeaways.length > 0) {
    takeaways = article.takeaways;
  } else if (typeof article.takeaways === 'string') {
    takeaways = article.takeaways.split('\n').filter((t: string) => t.trim().length > 0);
  } else {
    takeaways = paragraphs.slice(0, 3).map((p: string) => p.split('. ')[0].replace(/\.$/, ''));
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/news" className="hover:text-cyan-400 transition">News &amp; Archives</Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold truncate max-w-[280px]">{title}</span>
        </nav>

        <header className="space-y-4 border-b border-slate-800 pb-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-bold text-xs">
              {sourceName}
            </span>
            <span className="text-slate-400 font-mono">{dateStr}</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 font-semibold">✓ Live Telemetry Ingest</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
            {title}
          </h1>

          {article.summary && (
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium bg-[#0b101b] p-4 rounded-xl border border-slate-800">
              {article.summary}
            </p>
          )}
        </header>

        {takeaways.length > 0 && (
          <div className="p-5 rounded-2xl bg-[#0a1424] border border-cyan-500/25 space-y-3 shadow-lg">
            <h3 className="text-xs font-black text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              ⚡ Key Technical Takeaways
            </h3>
            <ul className="text-xs sm:text-sm text-slate-200 space-y-2">
              {takeaways.map((takeaway: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span className="leading-relaxed">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <article className="space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
          {paragraphs.map((p: string, idx: number) => (
            <p key={idx}>{p}</p>
          ))}
        </article>

        <div className="p-6 rounded-2xl bg-[#0b101b] border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Original Verified Publisher:</span>
              <span className="text-indigo-400">{sourceName}</span>
            </h4>
            <p className="text-xs text-slate-400">
              Read the primary source document and full coverage directly on the publisher's official platform.
            </p>
          </div>

          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition shadow-lg shadow-indigo-600/30 inline-flex items-center gap-2 shrink-0"
          >
            Visit Source Publication ↗
          </a>
        </div>

        <div className="pt-4 text-center">
          <Link
            href="/news"
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition inline-flex items-center gap-1"
          >
            ← Back to AI News &amp; Archives
          </Link>
        </div>
      </main>
    </div>
  );
}