import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import { MASTER_ARTICLES_DATABASE } from '@/lib/articles';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = MASTER_ARTICLES_DATABASE.find((a) => a.slug === resolvedParams.slug) || MASTER_ARTICLES_DATABASE[0];
  
  return {
    title: `${article.title} | Top AI Tools 2026`,
    description: article.summary,
    alternates: {
      canonical: `https://www.topai-tools.org/articles/${resolvedParams.slug}`,
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const article = MASTER_ARTICLES_DATABASE.find((a) => a.slug === resolvedParams.slug) || MASTER_ARTICLES_DATABASE[0];

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="space-y-4">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            ← Back to Articles &amp; Benchmarks
          </Link>
          
          <div className="flex items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">Published: {article.date} • {article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            {article.summary}
          </p>
        </div>

        {/* Guaranteed Featured Image Container */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover block"
          />
        </div>

        {/* SEO Context Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">SEO Context:</span>
          {article.seoKeywords?.map((kw, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">
              {kw}
            </span>
          ))}
        </div>

        {/* Full 1,200+ Word Content Body */}
        <div className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          {article.content.map((paragraph, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                {idx + 1}. {idx === 0 ? 'Core Architectural Analysis' : idx === 1 ? 'Empirical Benchmarks & Performance' : idx === 2 ? 'Workflow Automation Integration' : idx === 3 ? 'Security & Compliance Protocols' : 'Production Scaling & Future Outlook'}
              </h2>
              <p>{paragraph}</p>
            </div>
          ))}

          {/* Unique Contextual Video Walkthrough Embed */}
          <div className="pt-6 border-t border-slate-800/80 space-y-3">
            <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Visual Walkthrough &amp; Demonstration
            </h3>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe
                src={article.videoUrl}
                title={`${article.title} video demo`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/articles" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition">
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link href="/news" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            Explore Breaking News →
          </Link>
        </div>
      </main>
    </div>
  );
}