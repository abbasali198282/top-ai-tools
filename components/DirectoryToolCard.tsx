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
  const displayTags = tags.length > 0 ? tags : [category].filter(Boolean);

  return (
    <div className="bg-white rounded-2xl p-4 text-slate-900 shadow-xl flex flex-col justify-between border border-slate-200 transition-all hover:shadow-2xl">
      <div>
        {/* Top Header inside card */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-3 font-mono">
          <span>#{index + 1}</span>
          <span>2026</span>
        </div>

        {/* Name and Pricing Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/tools/${safeSlug}`} className="text-base font-extrabold text-slate-900 hover:text-indigo-600 transition line-clamp-1">
            {name}
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">
            {pricingType}
          </span>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed font-normal">
          {tagline || description || 'Explore empirical benchmarks, pricing breakdowns, and feature reviews.'}
        </p>

        {/* Category & Feature Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {displayTags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-700 text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] text-slate-600 line-clamp-3 mb-4 leading-normal">
          {description || tagline}
        </p>

        {/* Pink Details Action Button */}
        <Link
          href={`/tools/${safeSlug}`}
          className="w-full py-2.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-pink-600/30 flex items-center justify-center transition"
        >
          Details
        </Link>
      </div>
    </div>
  );
}