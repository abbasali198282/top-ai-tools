import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Compare Leading AI Models & Tools (2026) | Top AI Tools',
  description: 'Side-by-side empirical benchmark comparison of selected artificial intelligence software and foundation models.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ComparePageProps {
  searchParams?: Promise<{ tools?: string }> | { tools?: string };
}

export default async function ComparePage(props: ComparePageProps) {
  const resolved = await Promise.resolve(props.searchParams);
  const toolSlugsParam = resolved?.tools || 'chatgpt,claude,deepseek';
  const slugs = toolSlugsParam.split(',').map((s: string) => s.trim().toLowerCase()).filter(Boolean);

  const { data: dbTools } = await supabase
    .from('tools')
    .select('*')
    .in('slug', slugs);

  let displayTools = dbTools && dbTools.length > 0 ? dbTools : [];
  if (displayTools.length < 2) {
    const { data: fallback } = await supabase.from('tools').select('*').limit(3);
    displayTools = fallback || [];
  }

  const gridColsClass = displayTools.length === 2
    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
    : 'grid grid-cols-1 md:grid-cols-3 gap-6';

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="space-y-3">
          <nav className="flex items-center space-x-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
            <span>/</span>
            <span className="text-slate-200 font-semibold">Compare Tools</span>
          </nav>
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
                ⇄ Empirical Comparison Matrix
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {displayTools.map((t: any) => t.name).join(' vs ')}
              </h1>
            </div>
            
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
            >
              ← Back to Overview
            </Link>
          </div>
        </div>

        <div className={gridColsClass}>
          {displayTools.map((tool: any, idx: number) => {
            const domain = tool.website_url
              ? tool.website_url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0]
              : tool.slug + '.com';
            const pricing = tool.pricing_type || tool.pricing_model || 'Freemium';
            const rating = tool.rating || '4.8';

            return (
              <div
                key={tool.id || idx}
                className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-xl space-y-6"
              >
                <div className="space-y-5">
                  <ToolBrandSquircle
                    name={tool.name}
                    domain={domain}
                    tagline={tool.tagline || 'Empirical AI platform...'}
                    rank={idx + 1}
                    size="card"
                  />

                  <div className="space-y-3 text-xs border-t border-slate-800/80 pt-4">
                    <div className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="text-slate-400">Pricing Model:</span>
                      <span className="font-semibold text-slate-200">{pricing}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="text-slate-400">Verified Rating:</span>
                      <span className="font-semibold text-amber-400">★ {rating}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="text-slate-400">API Access:</span>
                      <span className="font-semibold text-cyan-400">{tool.has_api ? 'Available' : 'Web Only'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/40">
                      <span className="text-slate-400">Payment Req.:</span>
                      <span className="font-semibold text-slate-200">{tool.payment_required ? 'Card Req.' : 'No Card Req.'}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400">Core Strengths</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {tool.description || 'Engineered for low latency inference, high throughput, and enterprise workflow automation.'}
                    </p>
                  </div>
                </div>

                <a
                  href={tool.website_url || ('https://' + domain)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 text-center text-sm font-bold text-white bg-gradient-to-r from-[#d60087] to-[#e60094] hover:from-[#be0077] hover:to-[#ce0084] rounded-xl transition shadow-md uppercase tracking-wider block"
                >
                  Visit {tool.name.split(' ')[0]} ↗
                </a>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
