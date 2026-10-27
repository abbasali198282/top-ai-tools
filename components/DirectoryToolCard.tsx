import Link from 'next/link';

interface DirectoryToolCardProps {
  index: number;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  pricingType?: string;
  category?: string;
  tags?: string[];
  websiteUrl?: string;
}

export default function DirectoryToolCard({
  index,
  name,
  slug,
  tagline,
  description,
  pricingType = 'Freemium',
  category = 'AI Tool',
  tags = [],
  websiteUrl,
}: DirectoryToolCardProps) {
  const safeSlug = slug || '';

  return (
    <div className="group relative bg-[#0b101b] border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-sm shadow-md">
              {name ? name.charAt(0).toUpperCase() : 'AI'}
            </div>
            <div>
              <Link href={`/tools/${safeSlug}`} className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                {name}
              </Link>
              <span className="text-[11px] font-medium text-slate-400 block">
                {category}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            {pricingType}
          </span>
        </div>

        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed font-normal">
          {tagline || description || 'Explore empirical benchmarks, pricing breakdowns, and feature reviews.'}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs">
        <span className="font-mono text-[10px] text-slate-500">
          #{index + 1} Indexed
        </span>
        <div className="flex items-center gap-2">
          {websiteUrl && (
            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition px-2 py-1 rounded-lg bg-slate-900 border border-slate-800"
            >
              Visit ↗
            </a>
          )}
          <Link
            href={`/tools/${safeSlug}`}
            className="text-cyan-400 hover:text-cyan-300 font-bold transition flex items-center gap-1"
          >
            Teardown →
          </Link>
        </div>
      </div>
    </div>
  );
}