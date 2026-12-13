'use client';
import { useState } from 'react';
import Link from 'next/link';

interface TopToolProps {
  rank: number;
  name: string;
  websiteUrl?: string;
  tagline?: string;
  slug: string;
  iconUrl?: string;
}

// Direct brand lookup for all AI tools in your catalog
const BRAND_DOMAINS = [
  { match: 'playht', domain: 'play.ht', cleanName: 'PlayHT' },
  { match: 'magnific', domain: 'magnific.ai', cleanName: 'Magnific' },
  { match: 'langgraph', domain: 'langchain.com', cleanName: 'LangGraph' },
  { match: 'recraft', domain: 'recraft.ai', cleanName: 'Recraft' },
  { match: 'ideogram', domain: 'ideogram.ai', cleanName: 'Ideogram' },
  { match: 'qdrant', domain: 'qdrant.tech', cleanName: 'Qdrant' },
  { match: 'fireworks', domain: 'fireworks.ai', cleanName: 'Fireworks AI' },
  { match: 'cohere', domain: 'cohere.com', cleanName: 'Cohere' },
  { match: 'crewai', domain: 'crewai.com', cleanName: 'CrewAI' },
  { match: 'synthesia', domain: 'synthesia.io', cleanName: 'Synthesia' },
  { match: 'together', domain: 'together.ai', cleanName: 'Together AI' },
  { match: 'weaviate', domain: 'weaviate.io', cleanName: 'Weaviate' },
  { match: 'deepgram', domain: 'deepgram.com', cleanName: 'Deepgram' },
  { match: 'descript', domain: 'descript.com', cleanName: 'Descript' },
  { match: 'exa', domain: 'exa.ai', cleanName: 'Exa AI' },
  { match: 'metaphor', domain: 'exa.ai', cleanName: 'Exa AI' },
  { match: 'cartesia', domain: 'cartesia.ai', cleanName: 'Cartesia' },
  { match: 'respeecher', domain: 'respeecher.com', cleanName: 'Respeecher' },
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
  { match: 'tavily', domain: 'tavily.com', cleanName: 'Tavily' },
  { match: 'v0', domain: 'v0.dev', cleanName: 'v0.dev' },
  { match: 'cursor', domain: 'cursor.com', cleanName: 'Cursor' },
  { match: 'bolt', domain: 'bolt.new', cleanName: 'Bolt.new' },
  { match: 'lovable', domain: 'lovable.dev', cleanName: 'Lovable' },
  { match: 'napkin', domain: 'napkin.ai', cleanName: 'Napkin' },
  { match: 'krisp', domain: 'krisp.ai', cleanName: 'Krisp' },
  { match: 'whisper', domain: 'openai.com', cleanName: 'Whisper' },
  { match: 'assemblyai', domain: 'assemblyai.com', cleanName: 'AssemblyAI' },
  { match: 'stability', domain: 'stability.ai', cleanName: 'Stability AI' },
  { match: 'flux', domain: 'blackforestlabs.ai', cleanName: 'Flux' },
  { match: 'black forest', domain: 'blackforestlabs.ai', cleanName: 'Black Forest' },
  { match: 'replicate', domain: 'replicate.com', cleanName: 'Replicate' },
  { match: 'groq', domain: 'groq.com', cleanName: 'Groq' },
  { match: 'chatgpt', domain: 'chatgpt.com', cleanName: 'ChatGPT' },
  { match: 'claude', domain: 'claude.ai', cleanName: 'Claude' },
  { match: 'midjourney', domain: 'midjourney.com', cleanName: 'Midjourney' },
  { match: 'deepl', domain: 'deepl.com', cleanName: 'DeepL' },
  { match: 'perplexity', domain: 'perplexity.ai', cleanName: 'Perplexity' },
  { match: 'deepseek', domain: 'deepseek.com', cleanName: 'DeepSeek' },
  { match: 'hugging face', domain: 'huggingface.co', cleanName: 'Hugging Face' },
  { match: 'huggingface', domain: 'huggingface.co', cleanName: 'Hugging Face' },
];

export default function TopToolIconCard({
  rank,
  name,
  websiteUrl,
  tagline,
  slug,
  iconUrl,
}: TopToolProps) {
  const [useBackup, setUseBackup] = useState(false);
  const formattedRank = rank.toString().padStart(2, '0');

  // Match against known brands by checking tool name or slug
  const searchStr = (name + ' ' + slug).toLowerCase();
  const matchedBrand = BRAND_DOMAINS.find(b => searchStr.includes(b.match));

  // Determine external domain
  let cleanDomain = matchedBrand ? matchedBrand.domain : '';
  if (!cleanDomain && websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host && host !== 'topai-tools.org') {
        cleanDomain = host;
      }
    } catch {}
  }

  // Display Name: prefer clean concise name (like "PlayHT" or "Ideogram")
  const displayName = matchedBrand ? matchedBrand.cleanName : (cleanDomain || name);

  // Icon Source
  const targetDomain = cleanDomain || (slug.replace(/[^a-z0-9]/g, '') + '.com');
  const primaryIcon = iconUrl || ('https://icons.duckduckgo.com/ip3/' + targetDomain + '.ico');
  const secondaryIcon = 'https://www.google.com/s2/favicons?domain=' + targetDomain + '&sz=128';

  const initials = (displayName || name).replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'AI';

  return (
    <Link
      href={'/tools/' + slug}
      className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#0a1120] to-[#04070e] border border-blue-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.18)] transition-all duration-300 min-h-[175px]"
    >
      {/* Top Header: Monospace Rank */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">
        <span>{formattedRank}</span>
      </div>

      {/* Center Squircle App Icon */}
      <div className="my-2 flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-700/60 shadow-md flex items-center justify-center group-hover:scale-105 group-hover:border-cyan-500/40 transition-all duration-300">
          <img
            src={useBackup ? secondaryIcon : primaryIcon}
            alt={name + ' logo'}
            className="w-8 h-8 object-contain rounded-lg"
            onError={() => {
              if (!useBackup) {
                setUseBackup(true);
              }
            }}
            loading="lazy"
          />
        </div>
      </div>

      {/* Brand Title & Tagline */}
      <div className="space-y-1 text-center">
        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors truncate">
          {displayName}
        </h3>
        <p className="text-xs text-slate-400 group-hover:text-slate-300 line-clamp-1 leading-relaxed transition-colors">
          {tagline || 'Explore pricing, features and alternatives.'}{' '}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-slate-300 group-hover:text-cyan-300">
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
