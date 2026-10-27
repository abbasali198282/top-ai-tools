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
    <div className="bg-white rounded-3xl p-4 text-slate-900 shadow-2xl flex flex-col justify-between border border-slate-200 transition-all">
      <div>
        {/* Dark Top Banner Box matching Screenshot 14 */}
        <div className="bg-[#0b0f19] rounded-2xl p-3 mb-4 text-white border border-slate-800">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2 font-mono">
            <span>#{index + 1}</span>
            <span>2026</span>
          </div>
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-xs shadow-md">
              {name ? name.charAt(0).toUpperCase() : 'AI'}
            </div>
            <h3 className="text-sm font-black text-white truncate">{name}</h3>
          </div>
          <p className="text-[11px] text-slate-400 line-clamp-1 font-normal">
            {tagline || description || 'Explore empirical benchmarks.'}
          </p>
        </div>

        {/* Title & Pricing Badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link href={`/tools/${safeSlug}`} className="text-base font-extrabold text-slate-900 hover:text-indigo-600 transition line-clamp-1">
            {name}
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-slate-700 uppercase">
            {pricingType}
          </span>
        </div>

        {/* Category & Tags Pills */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {displayTags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-teal-700 text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description body */}
        <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed font-normal">
          {description || tagline}
        </p>
      </div>

      {/* Pink Details Action Button */}
      <Link
        href={`/tools/${safeSlug}`}
        className="w-full py-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-pink-600/30 flex items-center justify-center transition"
      >
        Details
      </Link>
    </div>
  );
}