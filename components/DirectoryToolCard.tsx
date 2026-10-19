'use client';
import Link from 'next/link';
import ToolBrandSquircle from './ToolBrandSquircle';

interface DirectoryToolCardProps {
  id?: string | number;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  websiteUrl?: string;
  index?: number;
}

const DIRECTORY_METADATA: Record<string, {
  cleanName: string;
  shortTagline: string;
  domain: string;
  badges: string[];
  summary: string;
}> = {
  'ideogram': {
    cleanName: 'Ideogram',
    shortTagline: 'Typography & Graphic Design...',
    domain: 'ideogram.ai',
    badges: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    summary: 'Industry-leading visual generation engine famous for flawless lettering, accurate text rendering, and stylized graphic design compositions.',
  },
  'deepgram': {
    cleanName: 'Deepgram',
    shortTagline: 'Lightning fast speech-to-text API...',
    domain: 'deepgram.com',
    badges: ['Speech-to-Text', 'Nova-2 Model', 'Voice AI Agent', 'Real-Time Audio', 'Audio API'],
    summary: 'Enterprise automatic speech recognition platform delivering sub-300ms latency, high word accuracy, and voice intelligence APIs.',
  },
  'leonardo': {
    cleanName: 'Leonardo.Ai',
    shortTagline: 'Generative asset studio & canvas...',
    domain: 'leonardo.ai',
    badges: ['Game Asset Studio', 'Character Design', 'Canvas Editor', 'Style Tuning', 'Prompt Magic'],
    summary: 'Creative suite utilizing generative AI to produce production-ready visual assets, concept art, and textured 3D game models.',
  },
  'qdrant': {
    cleanName: 'Qdrant',
    shortTagline: 'High-performance vector search...',
    domain: 'qdrant.tech',
    badges: ['Vector Database', 'High Throughput', 'Hybrid Search', 'Cloud Infrastructure', 'Payload Filtering'],
    summary: 'Production-ready vector similarity engine engineered in Rust, built for large-scale embeddings, multimodal RAG, and deep semantic discovery.',
  },
  'langgraph': {
    cleanName: 'LangGraph',
    shortTagline: 'Stateful multi-actor agent loops...',
    domain: 'langchain.com',
    badges: ['Multi-Agent', 'Stateful Cycles', 'Human-in-the-Loop', 'Orchestration', 'SDK'],
    summary: 'Cyclic graph-based orchestration framework for developing complex, fault-tolerant multi-actor autonomous agent systems.',
  },
  'magnific': {
    cleanName: 'Magnific',
    shortTagline: 'Detail enhancement & 4K upscaler...',
    domain: 'magnific.ai',
    badges: ['Detail Enhancement', '4K Upscaling', 'Texture Synthesis', 'Photoshop Plugin', 'Creative Re-render'],
    summary: 'High-fidelity image upscaler and relighting engine that hallucinates micro-details, textures, and crisp resolutions into low-res inputs.',
  },
  'tavily': {
    cleanName: 'Tavily Search',
    shortTagline: 'Search engine built for AI agents...',
    domain: 'tavily.com',
    badges: ['Agent Search', 'Real-Time Web', 'RAG Pipelines', 'Fact Verification', 'Developer API'],
    summary: 'Search and information retrieval engine built specifically for autonomous agents, returning clean markdown and cited facts without web clutter.',
  },
  'semantic': {
    cleanName: 'Semantic Kernel',
    shortTagline: 'Enterprise SDK integrating LLMs...',
    domain: 'microsoft.com',
    badges: ['Enterprise SDK', 'Microsoft Cloud', 'Agent Orchestration', 'Memory Connectors', 'C# & Python'],
    summary: 'Lightweight enterprise SDK from Microsoft that integrates LLMs with conventional programming languages to build complex AI agents.',
  },
  'recraft': {
    cleanName: 'Recraft',
    shortTagline: 'Vector design & 3D brand assets...',
    domain: 'recraft.ai',
    badges: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    summary: 'AI design platform that generates clean, fully editable SVG vectors, 3D brand assets, and custom icon collections with consistent visual styles.',
  },
  'playht': {
    cleanName: 'PlayHT',
    shortTagline: 'Conversational voice generator...',
    domain: 'playht.app',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'descript': {
    cleanName: 'Descript',
    shortTagline: 'Video & podcast text-based editor...',
    domain: 'descript.com',
    badges: ['Podcast Editing', 'Text-Based Video', 'Voice Clone Overdub', 'Studio Sound', 'Screen Recorder'],
    summary: 'All-in-one video and podcast editor that makes editing audio as simple as editing a text document, with automated voice cloning.',
  },
  'cohere': {
    cleanName: 'Cohere',
    shortTagline: 'Scalable frontier enterprise LLMs...',
    domain: 'cohere.com',
    badges: ['Enterprise LLMs', 'Command R+', 'Multilingual RAG', 'Fine-Tuning', 'Embeddings'],
    summary: 'Scalable frontier enterprise language models optimized for complex multi-step reasoning, private cloud deployments, and multilingual search.',
  },
  'chatgpt': {
    cleanName: 'ChatGPT',
    shortTagline: 'The global standard in AI reasoning...',
    domain: 'openai.com',
    badges: ['Conversational AI', 'GPT-4o & o1', 'Code Interpreter', 'Multimodal Vision', 'Custom GPTs'],
    summary: 'The benchmark conversational intelligence platform setting industry standards for reasoning, creative drafting, and multi-turn workflows.',
  },
  'claude': {
    cleanName: 'Claude',
    shortTagline: 'Frontier reasoning & Artifacts...',
    domain: 'anthropic.com',
    badges: ['Claude 3.5 Sonnet', 'Interactive Artifacts', '200K Context', 'Code Reasoning', 'Document Analysis'],
    summary: 'Anthropic leading AI assistant recognized for natural prose, deep mathematical logic, codebase engineering, and interactive Artifacts.',
  },
  'superhuman': {
    cleanName: 'Superhuman AI',
    shortTagline: 'Save 4+ hours each week with mail...',
    domain: 'superhuman.com',
    badges: ['Email Automation', 'AI Writer', 'Productivity', 'Smart Inbox', 'Executive Assistant'],
    summary: 'Blazing fast AI email client that drafts contextual replies, triages incoming mail, summarizes lengthy threads, and automates calendar workflows.',
  },
  'cursor': {
    cleanName: 'Cursor',
    shortTagline: 'The AI-first code editor...',
    domain: 'cursor.com',
    badges: ['AI Code Editor', 'Copilot++ Chat', 'Repository Context', 'Bug Fixing', 'Fast Refactor'],
    summary: 'Next-generation code editor built for engineers with deep repository indexing, multi-file diff generation, and agentic debugging.',
  },
  'suno': {
    cleanName: 'Suno',
    shortTagline: 'Full songs in seconds...',
    domain: 'suno.com',
    badges: ['Music Generation', 'Vocals & Lyrics', 'Multi-Genre Audio', 'Full Songs', 'Audio AI'],
    summary: 'Create full radio-ready songs complete with vocals, instrumentals, and custom lyrics from simple natural language prompts.',
  },
  'runway': {
    cleanName: 'Runway Gen-3',
    shortTagline: 'Cinematic video generation...',
    domain: 'runwayml.com',
    badges: ['Gen-3 Alpha', 'Video Synthesis', 'Camera Control', 'Motion Brush', 'Visual FX'],
    summary: 'Pioneering frontier visual AI platform translating text, images, and video into cinematic, high-fidelity video sequences.',
  },
  'midjourney': {
    cleanName: 'Midjourney',
    shortTagline: 'Photorealistic image generation...',
    domain: 'midjourney.com',
    badges: ['Photorealism', 'v6 Engine', 'Stylized Art', 'Web Interface', 'Concept Design'],
    summary: 'The world standard in generative text-to-image synthesis, famous for cinematic lighting, nuanced textures, and visual artistry.',
  },
  'respeecher': {
    cleanName: 'Respeecher',
    shortTagline: 'Emmy-winning voice transformation...',
    domain: 'respeecher.com',
    badges: ['Voice Cloning', 'Audio Synthesis', 'Speech-to-Speech', 'Film & Gaming', 'Audio AI'],
    summary: 'Emmy-winning voice synthesis engine that matches subtle vocal nuances, emotional inflection, and natural acoustic timbre.',
  },
  'synthesia': {
    cleanName: 'Synthesia',
    shortTagline: 'AI video & avatar platform for business...',
    domain: 'synthesia.io',
    badges: ['AI Avatars', 'Text to Video', 'Voice Cloning', 'Localization', 'Video Editing'],
    summary: 'Turn text and documents into realistic corporate video presentations with studio-grade expressive avatars in over 140 languages.',
  },
};

export default function DirectoryToolCard({
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category,
  tags = [],
  websiteUrl,
  index,
}: DirectoryToolCardProps) {
  const searchKey = ((name || '') + ' ' + (slug || '')).toLowerCase();
  let meta = null;
  for (const [key, val] of Object.entries(DIRECTORY_METADATA)) {
    if (searchKey.includes(key)) {
      meta = val;
      break;
    }
  }

  const displayName = meta ? meta.cleanName : name;
  const shortTagline = meta ? meta.shortTagline : (tagline || 'Empirical AI platform...');
  const domain = meta ? meta.domain : (websiteUrl ? new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl).hostname.replace(/^www\./, '') : slug.split('-')[0].replace(/[^a-z0-9]/g, '') + '.com');

  const displayBadges = (meta && meta.badges.length > 0)
    ? meta.badges
    : (tags && tags.length >= 3 ? tags.slice(0, 5) : [category || 'Top AI', 'Generative AI', 'Workflow Automation', 'Productivity', 'Cloud API']);

  const displayDescription = meta ? meta.summary : (description || 'Benchmarked top-tier artificial intelligence platform offering industry-leading throughput, verified ratings, and low latency inference.');

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-200 p-4 font-sans text-slate-800">
      <div className="space-y-3.5">
        {/* Same Squircle Icon as Top 50 */}
        <ToolBrandSquircle
          name={displayName}
          domain={domain}
          tagline={shortTagline}
          rank={index !== undefined ? index + 1 : undefined}
          size="card"
        />

        {/* Title row */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h3 className="font-extrabold text-[17px] text-[#1e293b] tracking-tight truncate">
            {displayName}
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-300 bg-slate-50 text-slate-600 tracking-wider shrink-0 uppercase">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 4-5 Teal Capability Badges */}
        <div className="flex flex-wrap gap-1.5 min-h-[54px] content-start">
          {displayBadges.map((badge: string, idx: number) => (
            <span
              key={idx}
              className="text-[11px] font-bold px-2.5 py-1 rounded-[6px] bg-[#1d7d8e] text-white tracking-tight leading-none shadow-xs"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Concise Description */}
        <p className="text-[12px] text-[#475569] line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* Details Button */}
      <div className="pt-3.5 mt-auto">
        <Link
          href={'/tools/' + slug}
          className="w-full block py-2.5 px-4 text-center text-[13.5px] font-bold text-white bg-[#d60087] hover:bg-[#b80074] active:scale-[0.98] rounded-lg transition-colors shadow-sm tracking-wide"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
