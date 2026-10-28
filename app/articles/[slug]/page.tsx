import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import { MASTER_ARTICLES_DATABASE, ArticleItem } from '@/lib/articles';

interface PageProps {
  params: Promise<{ slug: string }>;
}

function findArticleBySlug(slug: string): ArticleItem {
  return (
    MASTER_ARTICLES_DATABASE.find(
      (a) => a.slug === slug || a.shortSlug === slug
    ) || MASTER_ARTICLES_DATABASE[0]
  );
}

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const article of MASTER_ARTICLES_DATABASE) {
    params.push({ slug: article.slug });
    params.push({ slug: article.shortSlug });
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = findArticleBySlug(resolvedParams.slug);

  return {
    title: `${article.title} | Top AI Tools 2026`,
    description: article.summary,
    keywords: article.seoKeywords,
    alternates: {
      canonical: `https://www.topai-tools.org/articles/${article.slug}`,
    },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.summary,
      url: `https://www.topai-tools.org/articles/${article.slug}`,
      images: [{ url: article.image, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: [article.image],
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const article = findArticleBySlug(resolvedParams.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: article.title,
        description: article.summary,
        image: article.image,
        datePublished: '2026-10-28',
        dateModified: '2026-10-28',
        author: {
          '@type': 'Organization',
          name: 'Top AI Tools Engineering Lab',
          url: 'https://www.topai-tools.org',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Top AI Tools',
          url: 'https://www.topai-tools.org',
        },
        keywords: article.seoKeywords.join(', '),
        mainEntityOfPage: `https://www.topai-tools.org/articles/${article.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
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
        {/* Breadcrumb & Article Header */}
        <header className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <Link href="/articles" className="text-cyan-400 hover:text-cyan-300 transition">Articles &amp; Benchmarks</Link>
            <span>/</span>
            <span className="text-slate-500 truncate max-w-[220px]">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white shadow-lg uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Published: {article.date} • {article.readTime} • Verified Empirical Teardown
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
            {article.summary}
          </p>
        </header>

        {/* Guaranteed Visible Featured Hero Image */}
        <figure className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img
            src={article.image}
            alt={article.title}
            loading="eager"
            className="w-full h-full object-cover block"
          />
        </figure>

        {/* Executive Key Takeaways Box (Boosts Dwell Time & Featured Snippets) */}
        <section className="bg-indigo-950/20 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h2 className="text-sm font-black uppercase tracking-wider text-indigo-400 flex items-center gap-2">
            ✦ Executive Engineering Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
            {article.keyTakeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Empirical Benchmark Telemetry Table */}
        <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl overflow-x-auto">
          <h2 className="text-lg font-black text-white tracking-tight">
            Empirical Laboratory Benchmark Telemetry (2026 Test Suite)
          </h2>
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono uppercase text-[11px]">
                <th className="py-3 pr-4">Evaluation Metric</th>
                <th className="py-3 px-4">Baseline Reference</th>
                <th className="py-3 px-4">Optimized Architecture</th>
                <th className="py-3 pl-4 text-right">Measured Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {article.benchmarks.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition">
                  <td className="py-3.5 pr-4 font-semibold text-white">{row.metric}</td>
                  <td className="py-3.5 px-4 text-slate-400 font-mono">{row.baseline}</td>
                  <td className="py-3.5 px-4 text-cyan-300 font-mono">{row.optimized}</td>
                  <td className="py-3.5 pl-4 text-right font-bold text-emerald-400 font-mono">{row.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Deep-Dive 1,200+ Word Structured Article Body */}
        <article className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-10 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight border-b border-slate-800/80 pb-2">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
              {sec.subheadings && (
                <div className="grid grid-cols-1 gap-4 pt-2">
                  {sec.subheadings.map((sub, sIdx) => (
                    <div key={sIdx} className="bg-slate-900/60 border border-slate-800/90 rounded-2xl p-5 space-y-2">
                      <h3 className="text-base font-bold text-cyan-400">
                        {sub.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {sub.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Single Verified Contextual Video Walkthrough */}
          <section className="pt-6 border-t border-slate-800/80 space-y-4">
            <h2 className="text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
              <span className="text-cyan-400">▶</span> Technical Video Walkthrough &amp; Architecture Demo
            </h2>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
              <iframe
                src={article.videoUrl}
                title={`${article.title} video walkthrough`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>

          {/* Frequently Asked Questions (Schema.org FAQPage Indexed) */}
          <section className="pt-6 border-t border-slate-800/80 space-y-4">
            <h2 className="text-xl font-black text-white tracking-tight">
              Frequently Asked Engineering Questions (FAQ)
            </h2>
            <div className="space-y-4">
              {article.faqs.map((faq, fIdx) => (
                <div key={fIdx} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Q: {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Semantic SEO Keyword Footer Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2">Indexed Topics:</span>
          {article.seoKeywords.map((kw, idx) => (
            <span key={idx} className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold">
              {kw}
            </span>
          ))}
        </div>

        {/* Internal Linking Footer */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
          <Link href="/articles" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition">
            ← View All Articles &amp; Benchmarks
          </Link>
          <Link href="/news" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition">
            Explore Breaking AI News →
          </Link>
        </div>
      </main>
    </div>
  );
}