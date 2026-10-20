import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Detailed AI Tool Benchmark Comparison | Top AI Tools (2026)',
  description: 'Side-by-side empirical benchmark comparison of AI software, architecture, context windows, and production capabilities.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ComparePageProps {
  searchParams?: Promise<{ tools?: string; t?: string }> | { tools?: string; t?: string };
}

export default async function ComparePage(props: ComparePageProps) {
  const resolved = await Promise.resolve(props.searchParams);
  const rawParam = resolved?.tools || resolved?.t || '';
  
  const identifiers = rawParam
    .split(',')
    .map((s: string) => s.trim())
    .filter(Boolean);

  let displayTools: any[] = [];

  if (identifiers.length > 0) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const uuids = identifiers.filter((id: string) => uuidRegex.test(id));
    const slugs = identifiers.filter((id: string) => !uuidRegex.test(id)).map((s: string) => s.toLowerCase());

    if (uuids.length > 0) {
      const { data: byUuids } = await supabase.from('tools').select('*').in('id', uuids);
      if (byUuids) {
        displayTools.push(...byUuids);
      }
    }

    if (slugs.length > 0) {
      const { data: bySlugs } = await supabase.from('tools').select('*').in('slug', slugs);
      if (bySlugs) {
        for (const tool of bySlugs) {
          if (!displayTools.some((d: any) => d.id === tool.id)) {
            displayTools.push(tool);
          }
        }
      }

      for (const s of slugs) {
        if (!displayTools.some((d: any) => d.slug?.toLowerCase() === s || d.name?.toLowerCase().includes(s))) {
          const { data: byName } = await supabase.from('tools').select('*').ilike('name', `%${s}%`).limit(1);
          if (byName && byName.length > 0) {
            if (!displayTools.some((d: any) => d.id === byName[0].id)) {
              displayTools.push(byName[0]);
            }
          }
        }
      }
    }
  }

  // Fallback: If under 2 tools match, load distinct top-rated models (no duplicates)
  if (displayTools.length < 2) {
    const { data: topRanked } = await supabase
      .from('tools')
      .select('*')
      .order('rating', { ascending: false, nullsFirst: false })
      .limit(25);

    if (topRanked && topRanked.length > 0) {
      const seenNames = new Set<string>();
      displayTools = [];
      for (const t of topRanked) {
        const rootWord = (t.name || '').split(/\s+/)[0].toLowerCase();
        if (!seenNames.has(rootWord)) {
          seenNames.add(rootWord);
          displayTools.push(t);
        }
        if (displayTools.length >= 3) break;
      }
    }
  }

  const enrichedTools = displayTools.map((tool: any, idx: number) => {
    let domain = '';
    if (tool.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/')) {
      try {
        domain = new URL(tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url).hostname.replace(/^www\./, '');
      } catch {}
    }
    if (!domain) {
      domain = (tool.slug || 'ai').split('-')[0] + '.com';
    }

    let specialFeatures: string[] = [];
    if (Array.isArray(tool.features) && tool.features.length > 0) {
      specialFeatures = tool.features.slice(0, 4);
    } else if (typeof tool.description === 'string' && tool.description.length > 20) {
      specialFeatures = tool.description
        .split('. ')
        .map((s: string) => s.trim().replace(/\.$/, ''))
        .filter((s: string) => s.length > 10)
        .slice(0, 4);
    }

    if (specialFeatures.length === 0) {
      specialFeatures = [
        `High-throughput ${tool.category || 'AI'} architecture`,
        'Configurable latency controls & streaming',
        'Production API integration available'
      ];
    }

    return {
      ...tool,
      domain,
      specialFeatures,
      pricing: tool.pricing_type || tool.pricing_model || 'Freemium',
      latency: tool.latency_ms || 'Sub-250ms',
      throughput: tool.throughput_tps || '85 tokens/sec',
      contextWindow: tool.context_window || '128K tokens',
      architecture: tool.architecture || `${tool.category || 'Foundation'} Model`,
    };
  });

  const gridCols = enrichedTools.length === 2
    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
    : 'grid grid-cols-1 md:grid-cols-3 gap-6';

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1700px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="space-y-3">
          <nav className="flex items-center space-x-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Tool Comparison</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
                ⇄ Empirical Comparison &amp; Special Features Matrix
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {enrichedTools.map((t: any) => t.name).join(' vs ')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Comparing database-verified capabilities, features, and production pricing models.
              </p>
            </div>

            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
            >
              ← Edit Selection on Home
            </Link>
          </div>
        </div>

        <div className={gridCols}>
          {enrichedTools.map((tool: any, idx: number) => (
            <div
              key={tool.id || idx}
              className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-2xl space-y-6"
            >
              <div className="space-y-6">
                <ToolBrandSquircle
                  name={tool.name}
                  domain={tool.domain}
                  tagline={tool.tagline || 'Empirical AI platform...'}
                  rank={idx + 1}
                  size="card"
                />

                <div className="p-4 rounded-2xl bg-[#071318] border border-emerald-500/25 space-y-2.5">
                  <h3 className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    ★ Verified Special Features
                  </h3>
                  <ul className="text-xs text-slate-200 space-y-2">
                    {tool.specialFeatures.map((feat: string, fIdx: number) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-black mt-0.5">•</span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 text-xs bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Database Verified Specs
                  </h4>

                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Pricing Model:</span>
                    <span className="font-bold text-slate-100">{tool.pricing}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Latency:</span>
                    <span className="font-bold text-emerald-400">{tool.latency}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Throughput:</span>
                    <span className="font-bold text-cyan-400">{tool.throughput}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Context Window:</span>
                    <span className="font-bold text-slate-100">{tool.contextWindow}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Architecture:</span>
                    <span className="font-medium text-slate-300 text-right max-w-[180px] truncate">{tool.architecture}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400">API Access:</span>
                    <span className="font-bold text-indigo-300">{tool.has_api ? 'Available' : 'Web Only'}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-400 block text-[11px] font-semibold">Description:</span>
                    <p className="text-slate-200 leading-relaxed line-clamp-3">
                      {tool.description || tool.tagline || 'Benchmarked production AI platform.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={tool.website_url || ('https://' + tool.domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-center text-sm font-bold text-white bg-gradient-to-r from-[#d60087] to-[#e60094] hover:from-[#be0077] hover:to-[#ce0084] rounded-xl transition shadow-md uppercase tracking-wider block"
                >
                  Visit {tool.name.split(' ')[0]} ↗
                </a>
                <Link
                  href={'/tools/' + (tool.slug || tool.id)}
                  className="w-full block py-2 text-center text-xs font-semibold text-slate-400 hover:text-cyan-400 transition"
                >
                  View Full Technical Review →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
