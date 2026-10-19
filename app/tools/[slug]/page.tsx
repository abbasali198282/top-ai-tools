import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import ReviewForm from '@/components/ReviewForm';
import ToolHeroImage from '@/components/ToolHeroImage';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function generateMetadata(props: any): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(props?.params);
  const slug = resolvedParams?.slug || '';
  const { data: tool } = await supabase
    .from('tools')
    .select('name, tagline, description')
    .eq('slug', slug)
    .single();

  if (!tool) return {};

  return {
    title: `${tool.name} Review, Features & Benchmarks (2026) | Top AI Tools`,
    description: tool.tagline || tool.description,
  };
}

const BRAND_METADATA: Record<string, {
  domain: string;
  url: string;
  bannerImage: string;
  tags: string[];
  paragraphs: string[];
  features: string[];
}> = {
  'respeecher': {
    domain: 'respeecher.com',
    url: 'https://www.respeecher.com',
    bannerImage: '/banners/respeecher.svg',
    tags: ['Voice Cloning', 'Audio Synthesis', 'Speech-to-Speech', 'Film & Gaming', 'Audio AI'],
    paragraphs: [
      'Respeecher is an Emmy-winning voice cloning and audio synthesis engine designed to match subtle human vocal nuances, emotional inflection, and natural acoustic timbre across speech-to-speech pipelines.',
      'The platform enables filmmakers, game studios, and audio creators to revive historical voices, recreate young versions of actors, or localize content into multiple languages while preserving the original performer emotional range.',
      'Built with strict voice ethics guardrails and enterprise-grade data isolation, Respeecher provides studio-grade fidelity that eliminates mechanical artifacts, giving production teams full control over pitch, pacing, and tone.'
    ],
    features: [
      'High-fidelity speech-to-speech voice transformation',
      'Proprietary deep neural acoustic modeling with emotional inflection',
      'Non-destructive studio audio stems and multi-track rendering',
      'Real-time voice transformation API with sub-200ms latency',
      'Ethical voice verification and synthetic media watermarking',
      'Cross-lingual voice transfer preserving original vocal signature',
      'Custom voice model training on small dataset voice samples',
      'Enterprise cloud endpoints with strict SOC2 data compliance'
    ],
  },
  'superhuman': {
    domain: 'superhuman.com',
    url: 'https://superhuman.com',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://superhuman.com',
    tags: ['Email Automation', 'AI Writer', 'Productivity', 'Smart Inbox', 'Executive Assistant'],
    paragraphs: [
      'Superhuman AI is a blazing fast email productivity suite engineered to help founders, executives, and high-velocity teams get through their inbox twice as fast.',
      'By analyzing your personal writing cadence, Superhuman AI drafts complete emails from short prompts, fixes grammar and tone on the fly, and generates instant executive summaries of long email chains.',
      'Integrated keyboard shortcuts, split inboxes, read statuses, and proactive calendar scheduling convert email management from a daily chore into an automated high-throughput workflow.'
    ],
    features: [
      'Context-aware email auto-drafting matching your personal tone',
      'One-click instantaneous thread summarization',
      'Voice-to-email dictation with automated punctuation and formatting',
      'Smart triage with automatic classification of VIP and urgent threads',
      'Automated follow-up reminders and scheduled outbound delivery',
      'Built-in calendar coordination with zero context switching',
      'End-to-end encryption across Gmail and Outlook enterprise suites'
    ],
  },
  'exa': {
    domain: 'exa.ai',
    url: 'https://exa.ai',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://exa.ai',
    tags: ['Neural Search', 'Web Embeddings', 'AI Agents', 'Data Extraction', 'API Gateway'],
    paragraphs: [
      'Exa AI (formerly Metaphor) is a search engine architected from the foundation up for autonomous LLM agents and data-intensive AI pipelines.',
      'Unlike traditional search engines that rely on keyword indexing and SEO algorithms, Exa uses vector embeddings to understand the semantic intent of queries, returning clean, parsed HTML and markdown directly to your agent.',
      'Developers leverage Exa to perform targeted company research, live fact checking, and real-time knowledge retrieval without parsing noisy web advertisements or cookie consent walls.'
    ],
    features: [
      'Semantic embedding search trained on high-quality internet data',
      'Direct markdown and clean text extraction ready for LLM context windows',
      'Domain filtering, date ranges, and live web crawl endpoints',
      'Find Similar Links engine using document vector similarity',
      'Sub-second API response times optimized for multi-agent loops',
      'Automated company and entity research pipelines',
      'Python and TypeScript SDKs with native LangChain integration'
    ],
  },
  'cohere': {
    domain: 'cohere.com',
    url: 'https://cohere.com',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://cohere.com',
    tags: ['Enterprise LLMs', 'Command R+', 'Multilingual RAG', 'Fine-Tuning', 'Embeddings'],
    paragraphs: [
      'Cohere builds frontier language models and neural search infrastructure specifically tailored for enterprise production workloads.',
      'Its flagship model, Command R+, excels at complex multi-step reasoning, Retrieval-Augmented Generation (RAG), and multi-turn tool calling across private enterprise data environments.',
      'Cohere offers flexible deployment topologies, enabling organizations to deploy models inside AWS Bedrock, Google Cloud Vertex AI, Microsoft Azure, or their own on-premise private VPCs.'
    ],
    features: [
      'Command R+ frontier reasoning model with 128k context length',
      'Industry benchmark Embed 3 multimodal and multilingual embeddings',
      'Rerank 3 endpoint for dramatic accuracy gains in search pipelines',
      'Strict data privacy guarantees: enterprise inputs never used for training',
      'Native multi-step tool use, citations, and grounded answer synthesis',
      'Fine-tuning capabilities on custom industry taxonomies',
      'Available across private VPCs, AWS, GCP, and Microsoft Azure'
    ],
  },
  'synthesia': {
    domain: 'synthesia.io',
    url: 'https://www.synthesia.io',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://www.synthesia.io',
    tags: ['AI Avatars', 'Text to Video', 'Voice Cloning', 'Localization', 'Video Editing'],
    paragraphs: [
      'Synthesia is an enterprise AI video generation platform that transforms text scripts and corporate documentation into photorealistic avatar videos in over 140 languages.',
      'Organizations eliminate cameras, sound stages, and expensive actors by generating training modules, marketing explainers, and customer onboarding videos directly in the browser.',
      'The platform includes custom studio avatar cloning, natural conversational micro-gestures, screen recording integrations, and brand collaboration workspaces.'
    ],
    features: [
      '230+ hyper-realistic stock AI avatars with emotional inflection',
      'Text-to-speech synthesis with 140+ languages and accents',
      'Custom personal avatar creation from studio or webcam video',
      'Integrated collaborative script editor with automated AI translations',
      'SCORM and MP4 export options for enterprise LMS integrations',
      'Screen recorder and rich stock template library',
      'Enterprise SSO, SOC2 certification, and content moderation governance'
    ],
  },
  'playht': {
    domain: 'playht.app',
    url: 'https://playht.app',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://playht.app',
    tags: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    paragraphs: [
      'PlayHT provides generative voice infrastructure that delivers studio-quality speech synthesis and real-time streaming voices for developers, podcasters, and AI voice agents.',
      'Powered by next-gen latent diffusion models, PlayHT reproduces delicate pauses, emotional emphasis, laughter, and subtle vocal inflections that bring digital characters to life.',
      'The platform offers both an intuitive web application for creating long-form audiobooks and high-throughput WebSocket streaming APIs for conversational phone and customer support agents.'
    ],
    features: [
      'Sub-200ms first-byte streaming speech API via WebSockets',
      'Voice cloning with high fidelity from a 30-second audio sample',
      'Over 900+ natural voices across 142 languages and dialects',
      'Full pronunciation dictionary and phoneme phonetic controls',
      'Commercial usage rights with export in 24kHz studio WAV and MP3',
      'SDK integrations for Node.js, Python, and browser frontends',
      'Audiobook multi-speaker studio with automated paragraph assignment'
    ],
  },
  'tavily': {
    domain: 'tavily.com',
    url: 'https://tavily.com',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://tavily.com',
    tags: ['Agent Search', 'Real-Time Web', 'RAG Pipelines', 'Fact Verification', 'Developer API'],
    paragraphs: [
      'Tavily is a search engine built specifically for AI agents, providing clean, factual, and real-time web intelligence directly formatted for LLM context windows.',
      'Unlike human-centric search engines filled with ads and heavy CSS, Tavily optimizes for low-latency retrieval, verifiable source citations, and high signal-to-noise ratio.',
      'It is widely integrated across LangChain, AutoGPT, and enterprise agent workflows to keep autonomous decision-making anchored in up-to-date facts.'
    ],
    features: [
      'Agent-optimized search returning structured markdown and JSON',
      'Live factual verification and direct quote extraction',
      'Comprehensive news and research search modes',
      'Sub-second query response speeds for interactive agents',
      'Native Python, TypeScript, and REST API support',
      'Pre-filtered noise, cookie-wall, and ad-free content scraping'
    ],
  },
  'ideogram': {
    domain: 'ideogram.ai',
    url: 'https://ideogram.ai',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://ideogram.ai',
    tags: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    paragraphs: [
      'Ideogram is a text-to-image platform that sets the industry standard for precise typography, coherent lettering, and graphic design rendering within generated imagery.',
      'Designers, marketers, and illustrators use Ideogram to create posters, merchandise graphics, and brand illustrations with reliable on-canvas spelling.',
      'With features like Magic Prompt and style palettes, users can reliably explore diverse aesthetic treatments while maintaining sharp composition control.'
    ],
    features: [
      'Accurate on-canvas text rendering and typography styling',
      'Magic Prompt intelligent prompt expansion system',
      'Versatile aesthetic controls from photorealism to stylized 3D',
      'High-resolution downloads and commercial usage rights',
      'Community inspiration gallery and collaborative feed'
    ],
  },
  'recraft': {
    domain: 'recraft.ai',
    url: 'https://recraft.ai',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://recraft.ai',
    tags: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    paragraphs: [
      'Recraft is an AI design platform that generates fully editable vector art, brand illustrations, 3D icons, and complete graphics packages.',
      'It allows teams to define specific color palettes and visual styles, ensuring that every asset produced matches their brand design system.',
      'Assets can be exported in clean SVG vectors or high-res raster formats, integrating directly into production web, mobile, and print pipelines.'
    ],
    features: [
      'Clean editable SVG vector export with customizable anchor paths',
      'Cohesive icon set and brand illustration generation',
      'Custom brand color palette locking and style presets',
      'Generative eraser, vector upscaling, and canvas editing tools',
      'Figma and Adobe design workflow integration'
    ],
  },
  'magnific': {
    domain: 'magnific.ai',
    url: 'https://magnific.ai',
    bannerImage: 'https://image.thum.io/get/width/700/crop/650/noanimate/https://magnific.ai',
    tags: ['Detail Enhancement', '4K Upscaling', 'Texture Synthesis', 'Photoshop Plugin', 'Creative Re-render'],
    paragraphs: [
      'Magnific is a high-fidelity image upscaler and enhancement engine that reconstructs micro-details, surface textures, and resolution in low-quality visuals.',
      'Using targeted prompt hallucination controls, creative professionals can introduce nuanced skin pores, fabric weaves, and environmental details.',
      'It has become an essential finishing tool for digital artists, concept illustrators, and film visual effects teams working with generative workflows.'
    ],
    features: [
      'High-resolution upscaling up to 4K and 8K output sizes',
      'Granular creativity slider to balance fidelity against hallucination',
      'Photoshop plugin integration for seamless studio workflows',
      'HDR relighting and texture detail enhancement',
      'Optimized presets for portraits, landscapes, and CGI rendering'
    ],
  },
};

function resolveToolData(tool: any) {
  const key = ((tool?.name || '') + ' ' + (tool?.slug || '')).toLowerCase();
  for (const [brand, meta] of Object.entries(BRAND_METADATA)) {
    if (key.includes(brand)) {
      return meta;
    }
  }

  const categoryTag = tool?.category || 'AI Innovation';
  const defaultTags = Array.isArray(tool?.tags) && tool.tags.length > 0
    ? tool.tags
    : [categoryTag, 'Generative AI', 'Workflow Automation', 'Cloud API', 'Productivity'];

  let domain = '';
  if (tool?.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/')) {
    try {
      const parsed = new URL(tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url);
      domain = parsed.hostname.replace(/^www\./, '');
    } catch {}
  }
  if (!domain) {
    domain = (tool?.slug || 'ai').toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  }

  const defaultUrl = (tool?.website_url && !tool.website_url.includes('topai-tools.org') && !tool.website_url.startsWith('/'))
    ? (tool.website_url.startsWith('http') ? tool.website_url : 'https://' + tool.website_url)
    : ('https://' + domain);

  return {
    domain,
    url: defaultUrl,
    bannerImage: tool?.image_url || ('https://image.thum.io/get/width/700/crop/650/noanimate/https://' + domain),
    tags: defaultTags,
    paragraphs: [
      tool?.description || 'Empirically benchmarked artificial intelligence platform offering high throughput, verified accuracy, and reliable integration pipelines.',
      'Engineered for low latency inference and workflow automation, allowing modern teams to streamline complex digital operations and scale productivity.',
      'Includes clean API access, robust data controls, and scalable infrastructure designed for modern production deployments.'
    ],
    features: [
      'Low latency inference engine with reliable uptime',
      'Automated workflow pipeline with custom triggers',
      'Clean developer API endpoints with comprehensive documentation',
      'Intuitive web management dashboard and team workspaces',
      'Enterprise security and data encryption standards',
      'Flexible tier options with transparent resource usage tracking'
    ],
  };
}

export default async function ToolDetailPage(props: any) {
  const resolvedParams = await Promise.resolve(props?.params);
  const slug = resolvedParams?.slug || '';

  const { data: tool } = await supabase
    .from('tools')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!tool) notFound();

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false });

  const resolved = resolveToolData(tool);
  const pricingType = tool.pricing_type || tool.pricing_model || 'Freemium';

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <span>/</span>
          <Link href="/new-launches" className="hover:text-cyan-400 transition">New Launches</Link>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{tool.name}</span>
        </nav>

        {/* 3-COLUMN MASTER CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* ========================================================= */}
          {/* 1. LEFT COLUMN: Proportional Hero Graphic & CTA Button    */}
          {/* ========================================================= */}
          <div className="lg:col-span-3 flex flex-col space-y-4 sticky top-6">
            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-2.5 shadow-lg">
              {/* Proportional frame matching Screenshot 124 & 132 */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#070b14] border border-slate-700/50 flex items-center justify-center">
                <ToolHeroImage
                  src={resolved.bannerImage}
                  alt={`${tool.name} hero preview`}
                  name={tool.name}
                />
              </div>
            </div>

            <a
              href={resolved.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 text-center text-sm font-extrabold text-white bg-gradient-to-r from-[#d60087] to-[#e60094] hover:from-[#be0077] hover:to-[#ce0084] active:scale-[0.99] rounded-xl transition-all duration-200 shadow-[0_0_20px_rgba(214,0,135,0.35)] uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              Try It ↗
            </a>

            <div className="text-center">
              <Link
                href={`/alternatives/${tool.slug}`}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
              >
                Find Alternatives →
              </Link>
            </div>
          </div>

          {/* ========================================================= */}
          {/* 2. MIDDLE COLUMN: Detailed Information                    */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-7 shadow-lg space-y-5">
            {/* Badges: Amber Pricing + Red/Coral Capability Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-md text-xs font-bold bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                {pricingType}
              </span>
              {resolved.tags.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-[#ef4444] text-white shadow-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Tool Heading */}
            <h1 className="text-3xl font-black text-white tracking-tight">
              {tool.name}
            </h1>

            {/* Narrative Editorial Description */}
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              {resolved.paragraphs.map((p: string, idx: number) => (
                <p key={idx}>
                  {idx === 0 ? (
                    <>
                      <a
                        href={resolved.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-cyan-400 hover:underline mr-1"
                      >
                        {tool.name}
                      </a>
                      {p.replace(tool.name, '')}
                    </>
                  ) : (
                    p
                  )}
                </p>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* 3. RIGHT COLUMN: Features + Comparison / Specifications   */}
          {/* ========================================================= */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Features Section */}
            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-3.5">
              <h2 className="text-base font-bold text-white tracking-tight">
                Key Capabilities & Features
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {resolved.features.map((feat: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Comparison & Metadata Section */}
            <div className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-4">
              <h2 className="text-base font-bold text-white tracking-tight">
                Benchmark Comparison & Specs
              </h2>

              {/* SEO Callout */}
              <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-300 leading-relaxed">
                <strong className="text-cyan-200 font-bold">(Seo Experts Says : </strong>
                Directories that deliver deep objective benchmarks, verified community ratings, and real-time updates dominate search rankings and user trust.)
              </div>

              {/* 4-Cell Matrix Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Pricing Model</span>
                  <span className="font-semibold text-slate-200">{pricingType}</span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Payment</span>
                  <span className="font-semibold text-slate-200">
                    {tool.payment_required ? 'Card Req.' : 'No Card Req.'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">API Access</span>
                  <span className="font-semibold text-slate-200">
                    {tool.has_api ? 'Available' : 'Web Only'}
                  </span>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[11px] mb-0.5">Verified Score</span>
                  <span className="font-semibold text-amber-400">
                    ★ {tool.rating || '4.8'} ({tool.review_count || 1})
                  </span>
                </div>
              </div>

              {/* Strengths & Drawbacks Cards */}
              <div className="space-y-3 pt-1">
                <div className="p-3.5 rounded-xl bg-[#09101d] border border-emerald-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    ✓ Strengths & Highlights
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Sub-250ms latency inference</li>
                    <li>Enterprise encryption standards</li>
                    <li>REST and WebSocket API endpoints</li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#140b10] border border-rose-500/20 space-y-1.5">
                  <h3 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    ✕ Potential Drawbacks
                  </h3>
                  <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                    <li>Rate throttles apply on free public tiers</li>
                    <li>Requires active network connectivity</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Community Reviews Section */}
        <section className="bg-[#0b101b] border border-slate-800/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
          <h2 className="text-xl font-bold text-white tracking-tight">Community Reviews</h2>
          {reviews && reviews.length > 0 ? (
            <div className="space-y-3">
              {reviews.map((r: any) => (
                <div key={r.id} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{r.user_name || 'Anonymous User'}</span>
                    <span className="text-amber-400">★ {r.rating}</span>
                  </div>
                  <p className="text-slate-400">{r.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">No community reviews submitted yet. Be the first to evaluate this tool.</p>
          )}

          <ReviewForm toolId={tool.id} />
        </section>
      </main>
    </div>
  );
}
