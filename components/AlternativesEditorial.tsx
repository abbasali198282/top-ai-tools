import Image from 'next/image';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import AlternativesVideo from '@/components/AlternativesVideo';
import type { AlternativesEntry, MediaFigure } from '@/lib/alternatives-content';

function Figure({ figure, priority = false }: { figure: MediaFigure; priority?: boolean }) {
  return (
    <figure className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-white">
        <Image
          src={figure.src}
          alt={figure.alt}
          width={figure.width}
          height={figure.height}
          sizes="(max-width: 1100px) 100vw, 1100px"
          className="h-auto w-full"
          priority={priority}
        />
      </div>
      <figcaption className="text-xs text-slate-500 leading-relaxed">
        {figure.caption}{' '}
        <a
          href={figure.sourceUrl}
          target="_blank"
          rel="nofollow noopener"
          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
        >
          {figure.sourceLabel}
        </a>
      </figcaption>
    </figure>
  );
}

export default function AlternativesEditorial({ entry }: { entry: AlternativesEntry }) {
  const url = `https://www.topai-tools.org/alternatives/${entry.slug}`;
  const checkedDate = entry.checkedDate ?? '29 October 2026';
  const publishedIso = entry.publishedIso ?? '2026-10-29';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: entry.h1,
        description: entry.metaDescription,
        image: [`https://www.topai-tools.org${entry.hero.src}`],
        datePublished: publishedIso,
        dateModified: publishedIso,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: { '@type': 'Organization', name: 'Top AI Tools', url: 'https://www.topai-tools.org' },
        publisher: {
          '@type': 'Organization',
          name: 'Top AI Tools',
          url: 'https://www.topai-tools.org',
        },
        about: entry.competitors.map((c) => ({ '@type': 'Organization', name: c.name, url: c.url })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.topai-tools.org' },
          { '@type': 'ListItem', position: 2, name: `${entry.name} alternatives`, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        name: `${entry.name} alternatives`,
        itemListElement: entry.competitors.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          url: c.url,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: entry.faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-indigo-400">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-200">{entry.name}</span>
          <span>/</span>
          <span className="text-slate-200">Alternatives</span>
        </nav>

        <header className="space-y-5 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Verified pricing · checked {checkedDate}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {entry.h1}
          </h1>
          <p className="text-slate-400 text-sm sm:text-lg max-w-3xl leading-relaxed">
            {entry.standfirst}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-mono">
            <span>{entry.domain}</span>
            <span>•</span>
            <span>{entry.competitors.length} alternatives</span>
            <span>•</span>
            <span>{entry.sources.length} vendor sources linked</span>
          </div>
        </header>

        <Figure figure={entry.hero} priority />

        <section className="space-y-4">
          {entry.intro.map((p, i) => (
            <p key={i} className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {p}
            </p>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">{entry.baselineHeading}</h2>
          <div className="w-full overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b101b]">
            <table className="w-full text-left text-xs sm:text-sm" style={{ minWidth: 720 }}>
              <thead>
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="py-3 px-4">Vendor</th>
                  <th className="py-3 px-4">Plan</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">What it includes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {entry.baseline.map((row) => (
                  <tr key={`${row.vendor}-${row.plan}`}>
                    <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">{row.vendor}</td>
                    <td className="py-3 px-4 text-slate-300">{row.plan}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400 whitespace-nowrap">{row.price}</td>
                    <td className="py-3 px-4 text-slate-400">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {entry.baselineNote}{' '}
            <a
              href={entry.baselineSource}
              className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
              rel="nofollow noopener"
              target="_blank"
            >
              Source
            </a>
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white tracking-tight">Watch these explained</h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-3xl">
            {entry.videosIntro ??
              `Two public videos that walk through ${entry.name} in practice. The player only loads from YouTube once you press play, so nothing is fetched from YouTube while you read.`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {entry.videos.map((video) => (
              <AlternativesVideo key={video.id} {...video} />
            ))}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Titles and channels were confirmed through YouTube’s oEmbed endpoint on {checkedDate}.
            Each video is hosted and owned by its creator, not by Top AI Tools.
          </p>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white tracking-tight">{entry.comparisonHeading}</h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {entry.comparisonIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {entry.competitors.map((c) => (
              <article
                key={c.name}
                className="p-6 bg-[#0c1017] border border-slate-800 rounded-2xl space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{c.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">{c.domain}</p>
                  </div>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="nofollow noopener"
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold whitespace-nowrap"
                  >
                    Pricing page →
                  </a>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-slate-200 font-semibold">Best for: </span>
                  {c.bestFor}
                </p>
                <p className="text-sm text-emerald-400/90 font-mono leading-relaxed">
                  {c.priceSummary}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {c.strengths.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="text-emerald-500 shrink-0">+</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {c.limits.map((l) => (
                    <li key={l} className="flex gap-2">
                      <span className="text-amber-500 shrink-0">−</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <Figure figure={entry.inlineFigure} />
        </section>

        <section className="space-y-10">
          {entry.sections.map((section) => (
            <div key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">Frequently asked questions</h2>
          <div className="space-y-3">
            {entry.faq.map((item) => (
              <details
                key={item.q}
                className="group bg-[#0b101b] border border-slate-800 rounded-xl p-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-slate-100 list-none flex justify-between gap-4">
                  {item.q}
                  <span className="text-indigo-400 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="space-y-3 border-t border-slate-800 pt-8">
          <h2 className="text-2xl font-bold text-white tracking-tight">How we checked these prices</h2>
          {entry.methodology.map((paragraph, i) => (
            <p key={i} className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="space-y-3 border-t border-slate-800 pt-8">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Sources</h2>
          <p className="text-xs text-slate-500">
            Every price on this page was read from these pages on {checkedDate}. Vendors change
            prices without notice.
          </p>
          <ul className="space-y-1.5 text-xs">
            {entry.sources.map((s) => (
              <li key={s.url} className="text-slate-400">
                <a
                  href={s.url}
                  target="_blank"
                  rel="nofollow noopener"
                  className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2"
                >
                  {s.label}
                </a>{' '}
                — accessed {s.accessed}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-slate-800 pt-8">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Related reading</h2>
          <div className="flex flex-wrap gap-2">
            {entry.related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="px-3 py-2 text-xs font-semibold bg-[#0c1017] border border-slate-800 rounded-lg text-slate-300 hover:border-indigo-500 hover:text-indigo-300 transition"
              >
                {r.label} →
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
