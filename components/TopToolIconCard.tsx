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

const KNOWN_DOMAINS = {
  'suno': 'suno.com',
  'suno-ai': 'suno.com',
  'canva': 'canva.com',
  'ideogram': 'ideogram.ai',
  'runway': 'runwayml.com',
  'runwayml': 'runwayml.com',
  'pika': 'pika.art',
  'krea': 'krea.ai',
  'leonardo': 'leonardo.ai',
  'leonardo-ai': 'leonardo.ai',
  'gamma': 'gamma.app',
  'gamma-app': 'gamma.app',
  'otter': 'otter.ai',
  'otter-ai': 'otter.ai',
  'descript': 'descript.com',
  'synthesia': 'synthesia.io',
  'heygen': 'heygen.com',
  'pinecone': 'pinecone.io',
  'weaviate': 'weaviate.io',
  'qdrant': 'qdrant.tech',
  'tavily': 'tavily.com',
  'langchain': 'langchain.com',
  'crewai': 'crewai.com',
  'autogen': 'microsoft.com',
  'v0': 'v0.dev',
  'cursor': 'cursor.com',
  'bolt': 'bolt.new',
  'bolt-new': 'bolt.new',
  'lovable': 'lovable.dev',
  'napkin': 'napkin.ai',
  'krisp': 'krisp.ai',
  'cartesia': 'cartesia.ai',
  'whisper': 'openai.com',
  'deepgram': 'deepgram.com',
  'assemblyai': 'assemblyai.com',
  'stability': 'stability.ai',
  'flux': 'blackforestlabs.ai',
  'replicate': 'replicate.com',
};

export default function TopToolIconCard({
  rank,
  name,
  websiteUrl,
  tagline,
  slug,
  iconUrl,
}: TopToolProps) {
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const formattedRank = rank.toString().padStart(2, '0');

  let cleanDomain = '';
  if (websiteUrl && !websiteUrl.includes('topai-tools.org') && !websiteUrl.startsWith('/')) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host && host !== 'topai-tools.org') {
        cleanDomain = host;
      }
    } catch {
      cleanDomain = '';
    }
  }

  const normalizedSlug = (slug || '').toLowerCase().trim();
  const resolvedDomain =
    cleanDomain ||
    (KNOWN_DOMAINS as Record<string, string>)[normalizedSlug] ||
    (name.includes('.') ? name.toLowerCase() : normalizedSlug.replace(/[^a-z0-9]/g, '') + '.com');

  const displayName = cleanDomain || name;

  const iconSources = [
    iconUrl,
    'https://www.google.com/s2/favicons?domain=' + resolvedDomain + '&sz=128',
    'https://icons.duckduckgo.com/ip3/' + resolvedDomain + '.ico',
    'https://icon.horse/icon/' + resolvedDomain,
  ].filter(Boolean) as string[];

  const currentIcon = iconSources[fallbackIndex];
  const initials = name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'AI';

  return (
    <Link
      href={'/tools/' + slug}
      className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#0a1120] to-[#04070e] border border-blue-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.18)] transition-all duration-300 min-h-[175px]"
    >
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">
        <span>{formattedRank}</span>
      </div>

      <div className="my-2 flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-700/60 shadow-md flex items-center justify-center group-hover:scale-105 group-hover:border-cyan-500/40 transition-all duration-300">
          {currentIcon && fallbackIndex < iconSources.length ? (
            <img
              src={currentIcon}
              alt={name + ' logo'}
              className="w-8 h-8 object-contain rounded-lg"
              onError={() => setFallbackIndex((prev) => prev + 1)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-900/40 to-blue-900/60 text-cyan-300 font-bold text-sm tracking-wider">
              {initials}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-1 text-center">
        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors truncate">
          {displayName}
        </h3>
        <p className="text-xs text-slate-400 group-hover:text-slate-300 line-clamp-1 leading-relaxed transition-colors">
          {tagline || 'Explore benchmark results and tools.'}{' '}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-slate-300 group-hover:text-cyan-300">
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
