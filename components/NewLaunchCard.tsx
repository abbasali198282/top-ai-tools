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

const BRAND_DOMAINS = [
  { match: 'superhuman', domain: 'superhuman.com', cleanName: 'Superhuman AI' },
  { match: 'exa', domain: 'exa.ai', cleanName: 'Exa AI' },
  { match: 'metaphor', domain: 'exa.ai', cleanName: 'Exa AI' },
  { match: 'cohere', domain: 'cohere.com', cleanName: 'Cohere' },
  { match: 'synthesia', domain: 'synthesia.io', cleanName: 'Synthesia' },
  { match: 'respeecher', domain: 'respeecher.com', cleanName: 'Respeecher' },
  { match: 'tavily', domain: 'tavily.com', cleanName: 'Tavily' },
  { match: 'playht', domain: 'playht.app', cleanName: 'PlayHT' },
  { match: 'play-ht', domain: 'playht.app', cleanName: 'PlayHT' },
  { match: 'magnific', domain: 'magnific.ai', cleanName: 'Magnific' },
  { match: 'langgraph', domain: 'langchain.com', cleanName: 'LangGraph' },
  { match: 'recraft', domain: 'recraft.ai', cleanName: 'Recraft' },
  { match: 'ideogram', domain: 'ideogram.ai', cleanName: 'Ideogram' },
  { match: 'qdrant', domain: 'qdrant.tech', cleanName: 'Qdrant' },
  { match: 'fireworks', domain: 'fireworks.ai', cleanName: 'Fireworks AI' },
  { match: 'crewai', domain: 'crewai.com', cleanName: 'CrewAI' },
  { match: 'together', domain: 'together.ai', cleanName: 'Together AI' },
  { match: 'weaviate', domain: 'weaviate.io', cleanName: 'Weaviate' },
  { match: 'deepgram', domain: 'deepgram.com', cleanName: 'Deepgram' },
  { match: 'descript', domain: 'descript.com', cleanName: 'Descript' },
  { match: 'cartesia', domain: 'cartesia.ai', cleanName: 'Cartesia' },
  { match: 'semantic kernel', domain: 'microsoft.com', cleanName: 'Semantic Kernel' },
  { match: 'llamaindex', domain: 'llamaindex.ai', cleanName: 'LlamaIndex' },
  { match: 'aider', domain: 'aider.chat', cleanName: 'Aider' },
  { match: 'suno', domain: 'suno.com', cleanName: 'Suno' },
  { match: 'canva', domain: 'canva.com', cleanName: 'Canva' },
  { match: 'runway', domain: 'runwayml.com', cleanName: 'Runway' },
  { match: 'pika', domain: 'pika.art', cleanName: 'Pika' },
  { match: 'krea', domain: 'krea.ai', cleanName: 'Krea' },
  { match: 'leonardo', domain: 'leonardo.ai', cleanName: 'Leonardo' },
  { match: 'gamma', domain: 'gamma.app', cleanName: 'Gamma' },
  { match: 'otter', domain: 'otter.ai', cleanName: 'Otter.ai' },
  { match: 'heygen', domain: 'heygen.com', cleanName: 'HeyGen' },
  { match: 'pinecone', domain: 'pinecone.io', cleanName: 'Pinecone' },
  { match: 'v0', domain: 'v0.dev', cleanName: 'v0.dev' },
  { match: 'cursor', domain: 'cursor.com', cleanName: 'Cursor' },
  { match: 'bolt', domain: 'bolt.new', cleanName: 'Bolt.new' },
  { match: 'lovable', domain: 'lovable.dev', cleanName: 'Lovable' },
  { match: 'napkin', domain: 'napkin.ai', cleanName: 'Napkin' },
  { match: 'krisp', domain: 'krisp.ai', cleanName: 'Krisp' },
  { match: 'whisper', domain: 'openai.com', cleanName: 'Whisper' },
  { match: 'chatgpt', domain: 'chatgpt.com', cleanName: 'ChatGPT' },
  { match: 'claude', domain: 'claude.ai', cleanName: 'Claude' },
  { match: 'midjourney', domain: 'midjourney.com', cleanName: 'Midjourney' },
  { match: 'deepl', domain: 'deepl.com', cleanName: 'DeepL' },
  { match: 'perplexity', domain: 'perplexity.ai', cleanName: 'Perplexity' },
  { match: 'deepseek', domain: 'deepseek.com', cleanName: 'DeepSeek' },
  { match: 'groq', domain: 'groq.com', cleanName: 'Groq' },
];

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
  const [imageError, setImageError] = useState(false);

  // 1. Resolve brand domain, ignoring any internal 'topai-tools.org'
  const searchStr = (name + ' ' + slug).toLowerCase();
  const matched = BRAND_DOMAINS.find(b => searchStr.includes(b.match));

  let resolvedDomain = matched ? matched.domain : '';
  if (!resolvedDomain && websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      resolvedDomain = parsed.hostname.replace(/^www\./, '');
    } catch {}
  }

  if (!resolvedDomain) {
    resolvedDomain = slug.replace(/[^a-z0-9]/g, '') + '.com';
  }

  const displayName = matched ? matched.cleanName : name;

  // Build high quality screenshot banner
  const previewBanner = imageUrl || ('https://image.thum.io/get/width/600/crop/600/noanimate/https://' + resolvedDomain);

  // Tags list
  const displayTags = (tags && tags.length > 0)
    ? tags.slice(0, 3)
    : [category || 'AI Tool', 'Generative AI'].filter(Boolean);

  const displayDescription = description || tagline || 'Benchmarked artificial intelligence platform for low latency inference and reliable integrations.';

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden p-3.5 text-slate-800">
      <div className="space-y-3">
        {/* 1. Square Screenshot / Feature Banner */}
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
          {!imageError ? (
            <img
              src={previewBanner}
              alt={displayName + ' UI preview'}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white text-center">
              <span className="text-2xl font-black text-cyan-400 mb-1">
                {displayName.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-xs font-semibold text-slate-300 truncate max-w-[140px]">
                {displayName}
              </span>
            </div>
          )}
        </div>

        {/* 2. Tool Name & Pricing Badge */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          <h3 className="font-bold text-base text-slate-900 truncate">
            {displayName}
          </h3>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-300 bg-slate-50 text-slate-600 uppercase tracking-wider shrink-0">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 3. Teal Category & Tag Badges */}
        <div className="flex flex-wrap gap-1.5 min-h-[46px] content-start">
          {displayTags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#007b8a] text-white tracking-tight leading-none"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 4. Description */}
        <p className="text-xs text-slate-600 line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* 5. Vibrant Magenta Details Button */}
      <div className="pt-3.5 mt-auto">
        <Link
          href={'/tools/' + slug}
          className="w-full block py-2.5 px-4 text-center text-sm font-bold text-white bg-[#d60087] hover:bg-[#be0077] active:scale-[0.99] rounded-lg transition-colors shadow-sm"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
