'use client';
import { useState } from 'react';
import Link from 'next/link';

interface NewLaunchCardProps {
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  websiteUrl?: string;
}

// Brand directory for domains, high-impact titles, and 4-5 key capability badges
const TOOL_METADATA: Record<string, { domain: string; cleanName: string; badges: string[]; summary: string }> = {
  'superhuman': {
    domain: 'superhuman.com',
    cleanName: 'Superhuman AI',
    badges: ['Email Automation', 'AI Writer', 'Productivity', 'Smart Inbox', 'Executive Assistant'],
    summary: 'Blazing fast AI email client that drafts contextual replies, triages incoming mail, summarizes lengthy threads, and automates calendar workflows.',
  },
  'exa': {
    domain: 'exa.ai',
    cleanName: 'Exa AI',
    badges: ['Neural Search', 'Web Embeddings', 'AI Agents', 'Data Extraction', 'API Gateway'],
    summary: 'Search engine designed from scratch for LLMs and autonomous agents to retrieve live, clean, and semantically filtered web knowledge.',
  },
  'cohere': {
    domain: 'cohere.com',
    cleanName: 'Cohere',
    badges: ['Enterprise LLMs', 'Command R+', 'Multilingual RAG', 'Fine-Tuning', 'Embeddings'],
    summary: 'Scalable frontier enterprise language models optimized for complex multi-step reasoning, private cloud deployments, and multilingual search.',
  },
  'synthesia': {
    domain: 'synthesia.io',
    cleanName: 'Synthesia',
    badges: ['AI Avatars', 'Text to Video', 'Voice Cloning', 'Localization', 'Video Editing'],
    summary: 'Turn text and documents into realistic corporate video presentations with studio-grade expressive avatars in over 140 languages.',
  },
  'respeecher': {
    domain: 'respeecher.com',
    cleanName: 'Respeecher',
    badges: ['Voice Cloning', 'Audio Synthesis', 'Speech-to-Speech', 'Film & Gaming', 'Audio AI'],
    summary: 'Emmy-winning voice synthesis engine that matches subtle vocal nuances, emotional inflection, and natural acoustic timbre.',
  },
  'tavily': {
    domain: 'tavily.com',
    cleanName: 'Tavily Search',
    badges: ['Agent Search', 'Real-Time Web', 'RAG Pipelines', 'Fact Verification', 'Developer API'],
    summary: 'Search and information retrieval engine built specifically for autonomous agents, returning clean markdown and cited facts without web clutter.',
  },
  'playht': {
    domain: 'playht.app',
    cleanName: 'PlayHT',
    badges: ['Voice Generator', 'Conversational AI', 'Sub-200ms Latency', 'Voice Cloning', 'Audiobooks'],
    summary: 'State-of-the-art voice generation platform delivering ultra-realistic, low-latency conversational speech for agents, apps, and creators.',
  },
  'ideogram': {
    domain: 'ideogram.ai',
    cleanName: 'Ideogram',
    badges: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    summary: 'Industry-leading visual generation engine famous for flawless lettering, accurate text rendering, and stylized graphic design compositions.',
  },
  'recraft': {
    domain: 'recraft.ai',
    cleanName: 'Recraft',
    badges: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    summary: 'AI design platform that generates clean, fully editable SVG vectors, 3D brand assets, and custom icon collections with consistent visual styles.',
  },
  'magnific': {
    domain: 'magnific.ai',
    cleanName: 'Magnific',
    badges: ['Detail Enhancement', '4K Upscaling', 'Texture Synthesis', 'Photoshop Plugin', 'Creative Re-render'],
    summary: 'High-fidelity image upscaler and relighting engine that hallucinates micro-details, textures, and crisp resolutions into low-res inputs.',
  },
  'qdrant': {
    domain: 'qdrant.tech',
    cleanName: 'Qdrant',
    badges: ['Vector Database', 'High Throughput', 'Hybrid Search', 'Cloud Infrastructure', 'Payload Filtering'],
    summary: 'Production-ready vector similarity engine engineered in Rust, built for large-scale embeddings, multimodal RAG, and deep semantic discovery.',
  },
  'langgraph': {
    domain: 'langchain.com',
    cleanName: 'LangGraph',
    badges: ['Multi-Agent', 'Stateful Cycles', 'Human-in-the-Loop', 'Orchestration', 'SDK'],
    summary: 'Cyclic graph-based orchestration framework for developing complex, fault-tolerant multi-actor autonomous agent systems.',
  },
};

export default function NewLaunchCard({
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category,
  tags = [],
  imageUrl,
  websiteUrl,
}: NewLaunchCardProps) {
  const [imgError, setImgError] = useState(false);

  // Match against tool metadata
  const searchKey = (name + ' ' + slug).toLowerCase();
  let matchedMeta: { domain: string; cleanName: string; badges: string[]; summary: string } | null = null;
  for (const [key, val] of Object.entries(TOOL_METADATA)) {
    if (searchKey.includes(key)) {
      matchedMeta = val;
      break;
    }
  }

  // 1. Resolve Display Name
  const displayName = matchedMeta ? matchedMeta.cleanName : name;

  // 2. Resolve Domain for live UI snapshot
  let domain = matchedMeta ? matchedMeta.domain : '';
  if (!domain && websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      domain = parsed.hostname.replace(/^www\./, '');
    } catch {}
  }
  if (!domain) {
    domain = slug.replace(/[^a-z0-9]/g, '') + '.com';
  }

  const previewBanner = imageUrl || ('https://image.thum.io/get/width/600/crop/600/noanimate/https://' + domain);

  // 3. Resolve 4-5 Quality / Feature Badges
  let displayBadges: string[] = [];
  if (matchedMeta && matchedMeta.badges.length > 0) {
    displayBadges = matchedMeta.badges;
  } else if (tags && tags.length >= 3) {
    displayBadges = tags.slice(0, 4);
  } else {
    // Generate intelligent quality badges from category and name
    displayBadges = [
      category || 'AI Innovation',
      'Generative AI',
      'API Integration',
      'Workflow Automation',
    ];
  }

  // 4. Resolve Description
  const displayDescription = matchedMeta
    ? matchedMeta.summary
    : (description || tagline || 'Empirically evaluated AI platform offering real-time model throughput, verified benchmarks, and low latency inference.');

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-200 p-4 font-sans text-slate-800">
      <div className="space-y-3.5">
        {/* Square App Screenshot / Feature Mockup */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 shadow-inner flex items-center justify-center">
          {!imgError ? (
            <img
              src={previewBanner}
              alt={displayName + ' interface preview'}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0c1427] to-[#070b14] text-white text-center">
              <span className="text-3xl font-black text-cyan-400 mb-1">
                {displayName.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xs font-semibold text-slate-300 truncate max-w-[140px]">
                {displayName}
              </span>
            </div>
          )}
        </div>

        {/* Title row with bold text and pricing badge */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h3 className="font-extrabold text-[19px] text-[#222a36] tracking-tight truncate">
            {displayName}
          </h3>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded border border-slate-300/80 bg-slate-50 text-slate-600 tracking-wide shrink-0">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 4 to 5 Key Quality Badges (Deep Teal) */}
        <div className="flex flex-wrap gap-1.5 min-h-[58px] content-start">
          {displayBadges.map((badge, idx) => (
            <span
              key={idx}
              className="text-[11px] font-bold px-2.5 py-1 rounded-[6px] bg-[#1d7d8e] text-white tracking-tight leading-none shadow-xs"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Concise Description */}
        <p className="text-[12.5px] text-[#556172] line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* Vibrant Magenta Details Button */}
      <div className="pt-4 mt-auto">
        <Link
          href={'/tools/' + slug}
          className="w-full block py-2.5 px-4 text-center text-[14px] font-bold text-white bg-[#d60087] hover:bg-[#b80074] active:scale-[0.98] rounded-lg transition-colors shadow-sm tracking-wide"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
