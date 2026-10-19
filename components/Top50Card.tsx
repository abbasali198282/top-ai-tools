'use client';
import Link from 'next/link';

interface Top50CardProps {
  rank: number;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  websiteUrl?: string;
}

// Master metadata for Top 50 icons, domains, and 4-5 quality badges
const TOP_50_METADATA: Record<string, {
  cleanName: string;
  shortTagline: string;
  domain: string;
  badges: string[];
  summary: string;
  iconBg?: string;
}> = {
  'chatgpt': {
    cleanName: 'ChatGPT',
    shortTagline: 'The global standard in AI reasoning...',
    domain: 'chatgpt.com',
    badges: ['Conversational AI', 'GPT-4o & o1', 'Code Interpreter', 'Multimodal Vision', 'Custom GPTs'],
    summary: 'The benchmark conversational intelligence platform setting industry standards for reasoning, creative drafting, and multi-turn workflows.',
  },
  'claude': {
    cleanName: 'Claude',
    shortTagline: 'Frontier reasoning & Artifacts...',
    domain: 'claude.ai',
    badges: ['Claude 3.5 Sonnet', 'Interactive Artifacts', '200K Context', 'Code Reasoning', 'Document Analysis'],
    summary: 'Anthropic leading AI assistant recognized for natural prose, deep mathematical logic, codebase engineering, and interactive Artifacts.',
  },
  'midjourney': {
    cleanName: 'Midjourney',
    shortTagline: 'Photorealistic image generation...',
    domain: 'midjourney.com',
    badges: ['Photorealism', 'v6 Engine', 'Stylized Art', 'Web Interface', 'Concept Design'],
    summary: 'The world standard in generative text-to-image synthesis, famous for cinematic lighting, nuanced textures, and visual artistry.',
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
  'perplexity': {
    cleanName: 'Perplexity AI',
    shortTagline: 'Where knowledge begins...',
    domain: 'perplexity.ai',
    badges: ['Answer Engine', 'Live Citations', 'Pro Search', 'File Uploads', 'Real-Time Web'],
    summary: 'AI conversational search engine delivering sourced answers with inline academic and live web citations.',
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
  'recraft': {
    cleanName: 'Recraft',
    shortTagline: 'Vector design & 3D brand assets...',
    domain: 'recraft.ai',
    badges: ['Vector Graphics', 'Icon Sets', '3D Illustrations', 'Brand Design', 'Brand Consistency'],
    summary: 'AI design platform that generates clean, fully editable SVG vectors, 3D brand assets, and custom icon collections with consistent visual styles.',
  },
  'ideogram': {
    cleanName: 'Ideogram',
    shortTagline: 'Typography & Graphic Design...',
    domain: 'ideogram.ai',
    badges: ['Typography AI', 'Image Generation', 'Graphic Design', 'Poster Creator', 'Photorealism'],
    summary: 'Industry-leading visual generation engine famous for flawless lettering, accurate text rendering, and stylized graphic design compositions.',
  },
};

export default function Top50Card({
  rank,
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category,
  tags = [],
  websiteUrl,
}: Top50CardProps) {
  const searchKey = (name + ' ' + slug).toLowerCase();
  let meta = null;
  for (const [key, val] of Object.entries(TOP_50_METADATA)) {
    if (searchKey.includes(key)) {
      meta = val;
      break;
    }
  }

  const displayName = meta ? meta.cleanName : name;
  const shortTagline = meta ? meta.shortTagline : (tagline || 'Empirical AI platform...');
  const domain = meta ? meta.domain : (websiteUrl ? new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl).hostname.replace(/^www\./, '') : slug.replace(/[^a-z0-9]/g, '') + '.com');
  const faviconUrl = 'https://www.google.com/s2/favicons?domain=' + domain + '&sz=128';

  const displayBadges = (meta && meta.badges.length > 0)
    ? meta.badges
    : (tags && tags.length >= 3 ? tags.slice(0, 5) : [category || 'Top AI', 'Generative AI', 'Workflow Automation', 'Productivity', 'Cloud API']);

  const displayDescription = meta ? meta.summary : (description || 'Benchmarked top-tier artificial intelligence platform offering industry-leading throughput, verified ratings, and low latency inference.');

  const formattedRank = rank < 10 ? '0' + rank : String(rank);

  return (
    <div className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-200 p-4 font-sans text-slate-800">
      <div className="space-y-3.5">
        
        {/* Top Dark Squircle Preview matching Screenshot 140 */}
        <div className="relative aspect-[4/3] w-full rounded-xl bg-[#090d16] border border-slate-800 p-4 flex flex-col justify-between items-center text-center overflow-hidden shadow-inner">
          {/* Rank Number in top-left */}
          <div className="w-full flex justify-start">
            <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
              {formattedRank}
            </span>
          </div>

          {/* Centered Logo Icon */}
          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 p-2 flex items-center justify-center backdrop-blur-md shadow-md">
            <img
              src={faviconUrl}
              alt={displayName + ' logo'}
              className="w-9 h-9 object-contain rounded-lg"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = 'https://placehold.co/128x128/0f172a/38bdf8?text=' + encodeURIComponent(displayName.slice(0, 2).toUpperCase());
              }}
            />
          </div>

          {/* Heading & Tagline */}
          <div className="space-y-0.5">
            <h4 className="text-base font-extrabold text-white tracking-tight truncate max-w-[190px]">
              {displayName}
            </h4>
            <p className="text-[11px] text-slate-400 truncate max-w-[200px]">
              {shortTagline}
            </p>
          </div>
        </div>

        {/* Title row with bold text and pricing badge */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <h3 className="font-extrabold text-[17px] text-[#1e293b] tracking-tight truncate">
            {displayName}
          </h3>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-300 bg-slate-50 text-slate-600 tracking-wider shrink-0 uppercase">
            {pricingType || 'Freemium'}
          </span>
        </div>

        {/* 4 to 5 Key Quality Badges (Deep Teal) */}
        <div className="flex flex-wrap gap-1.5 min-h-[54px] content-start">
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
        <p className="text-[12px] text-[#475569] line-clamp-4 leading-relaxed font-normal">
          {displayDescription}
        </p>
      </div>

      {/* Vibrant Magenta Details Button */}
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
