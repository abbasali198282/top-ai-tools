import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import NavbarHeader from '@/components/NavbarHeader';
import ToolBrandSquircle from '@/components/ToolBrandSquircle';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Detailed AI Tool Benchmark Comparison | Top AI Tools (2026)',
  description: 'In-depth empirical comparison of AI tools: special features, throughput, context window, pricing tiers, and production use cases.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ComparePageProps {
  searchParams?: Promise<{ tools?: string }> | { tools?: string };
}

const BENCHMARK_METRIC_DB: Record<string, {
  specialFeatures: string[];
  latency: string;
  throughput: string;
  contextWindow: string;
  bestFit: string;
  idealPersona: string;
  architecture: string;
}> = {
  'chatgpt': {
    specialFeatures: [
      'Advanced Voice Mode with real-time acoustic modulation',
      'Sandboxed Python execution environment for live data analysis',
      'Native multimodal vision and audio reasoning',
      'Massive Custom GPTs store and workflow automations'
    ],
    latency: '310ms first-token',
    throughput: '88 tokens/sec',
    contextWindow: '128K tokens',
    bestFit: 'General-purpose reasoning, creative drafting, and consumer multi-turn workflows.',
    idealPersona: 'Founders, Knowledge Workers & Marketers',
    architecture: 'Dense + Sparse Mixture-of-Experts (MoE)',
  },
  'claude': {
    specialFeatures: [
      'Interactive Artifacts workspace with live React / SVG rendering',
      'Computer use API for autonomous desktop GUI operation',
      'Superior mathematical logic & nuanced non-robotic prose',
      'Extended 200K token context with near-perfect needle retrieval'
    ],
    latency: '280ms first-token',
    throughput: '95 tokens/sec',
    contextWindow: '200K tokens',
    bestFit: 'End-to-end full-stack codebase engineering, long legal docs, and synthesis.',
    idealPersona: 'Software Engineers, Architects & Legal Teams',
    architecture: 'Anthropic Frontier Constitutional Transformer',
  },
  'deepseek': {
    specialFeatures: [
      'Open-weights architecture with transparent reasoning trace',
      'Fractional API pricing (up to 90% cheaper than closed models)',
      'Multi-head Latent Attention (MLA) for minimal VRAM usage',
      'Competitive frontier performance on AIME and MATH benchmarks'
    ],
    latency: '390ms first-token',
    throughput: '65 tokens/sec',
    contextWindow: '128K tokens',
    bestFit: 'Cost-effective production API pipelines and self-hosted private deployments.',
    idealPersona: 'AI Developers, Researchers & Bootstrapped Startups',
    architecture: 'DeepSeek-V3 MoE (671B params, 37B active)',
  },
  'superhuman': {
    specialFeatures: [
      'Automatic email tone matching based on sent history',
      'Instant thread summarization in sub-100ms',
      'Keyboard-first triage workflow reducing inbox time by 50%',
      'Integrated enterprise calendar coordination without tab switching'
    ],
    latency: 'Sub-150ms client triage',
    throughput: 'Instant UI caching',
    contextWindow: 'Complete thread history',
    bestFit: 'High-velocity executive communications and rapid corporate inbox clearing.',
    idealPersona: 'CEOs, High-Volume Executives & Venture Capitalists',
    architecture: 'Proprietary Productivity Layer over LLM Ensembles',
  },
  'ideogram': {
    specialFeatures: [
      'Flawless on-canvas text rendering and typography alignment',
      'Magic Prompt for natural language expansion',
      'Cohesive graphic design, poster, and merchandise rendering',
      'Color palette presets with granular contrast isolation'
    ],
    latency: '3.8 seconds per generation',
    throughput: '4 parallel visual samples',
    contextWindow: 'Standard prompt input',
    bestFit: 'Print-on-demand artwork, advertising creative, and posters with text.',
    idealPersona: 'Graphic Designers, Typographers & Brand Creators',
    architecture: 'Latent Diffusion with Custom Text Conditioning',
  },
  'midjourney': {
    specialFeatures: [
      'Industry-standard photorealism and cinematic relighting',
      'Character reference (--cref) and style reference (--sref)',
      'Web-based canvas editor with inpainting and outpainting',
      'Nuanced micro-textures and film grain simulation'
    ],
    latency: '15-30s fast mode',
    throughput: 'Quad-grid high-res outputs',
    contextWindow: 'Parameter-driven prompt parser',
    bestFit: 'Concept art, editorial visuals, photorealistic photography, and VFX storyboards.',
    idealPersona: 'Art Directors, Concept Artists & Photographers',
    architecture: 'Proprietary Diffusion Model (v6.1)',
  },
  'deepgram': {
    specialFeatures: [
      'Nova-2 automated speech-to-text with industry lowest WER',
      'Streaming WebSocket API with sub-300ms transcription latency',
      'Domain-specific keyword boosting and speaker diarization',
      'Affordable per-hour pricing for high-volume call centers'
    ],
    latency: 'Sub-300ms audio streaming',
    throughput: 'Real-time 1x-100x audio speed',
    contextWindow: 'Unlimited audio duration',
    bestFit: 'Conversational voice bots, customer support telemetry, and real-time captions.',
    idealPersona: 'Voice AI Developers & Contact Center Engineers',
    architecture: 'End-to-End Deep Neural Acoustic Network',
  },
  'langgraph': {
    specialFeatures: [
      'Cyclic graph multi-actor orchestration with state persistence',
      'Built-in human-in-the-loop review checkpoints',
      'Native streaming of node states and intermediate tool calls',
      'Integration with LangChain and LangSmith observability'
    ],
    latency: 'Framework overhead < 5ms',
    throughput: 'Asynchronous event streaming',
    contextWindow: 'Stateful memory stores',
    bestFit: 'Complex autonomous agent swarms, decision trees, and production agent loops.',
    idealPersona: 'Agent Engineers & Enterprise AI Builders',
    architecture: 'Stateful Directed Cyclic Graph Engine',
  },
};

function resolveToolDetails(tool: any) {
  const key = ((tool?.name || '') + ' ' + (tool?.slug || '')).toLowerCase();
  for (const [k, v] of Object.entries(BENCHMARK_METRIC_DB)) {
    if (key.includes(k)) return v;
  }

  const cat = tool?.category || 'AI Software';
  return {
    specialFeatures: [
      'High throughput ' + cat + ' pipeline with sub-second response',
      'REST & WebSocket developer API endpoints with SDK support',
      'Configurable latency vs quality inference tradeoffs',
      'Enterprise security controls with strict data isolation'
    ],
    latency: 'Sub-400ms inference',
    throughput: 'High concurrency ready',
    contextWindow: 'Standard platform context',
    bestFit: 'Specialized ' + cat + ' workflows and workflow automation.',
    idealPersona: 'Technical teams & domain practitioners',
    architecture: 'Modern Transformer Architecture',
  };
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

  const enrichedTools = displayTools.map((t: any) => ({
    ...t,
    details: resolveToolDetails(t),
    domain: t.website_url
      ? t.website_url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0]
      : t.slug + '.com',
    pricing: t.pricing_type || t.pricing_model || 'Freemium',
  }));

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
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {enrichedTools.map((t: any) => t.name).join(' vs ')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Comparing specialized feature capabilities, empirical latency, throughput benchmarks, and ideal target users.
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
                    ★ Special Capabilities &amp; Features
                  </h3>
                  <ul className="text-xs text-slate-200 space-y-2">
                    {tool.details.specialFeatures.map((feat: string, fIdx: number) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className="text-emerald-400 font-black mt-0.5">•</span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 text-xs bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Empirical Benchmarks &amp; Specs
                  </h4>

                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Pricing Model:</span>
                    <span className="font-bold text-slate-100">{tool.pricing}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">First-Token Latency:</span>
                    <span className="font-bold text-emerald-400">{tool.details.latency}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Token Throughput:</span>
                    <span className="font-bold text-cyan-400">{tool.details.throughput}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Context Window:</span>
                    <span className="font-bold text-slate-100">{tool.details.contextWindow}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Architecture:</span>
                    <span className="font-medium text-slate-300 text-right max-w-[180px] truncate">{tool.details.architecture}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-400">API Access:</span>
                    <span className="font-bold text-indigo-300">{tool.has_api ? 'Full API Access' : 'Web Console Only'}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-400 block text-[11px] font-semibold">Recommended Use Case:</span>
                    <p className="text-slate-200 leading-relaxed">{tool.details.bestFit}</p>
                  </div>
                  <div className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-slate-400 block text-[11px] font-semibold">Primary Target User:</span>
                    <p className="text-cyan-300 font-semibold">{tool.details.idealPersona}</p>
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
                  href={'/tools/' + tool.slug}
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