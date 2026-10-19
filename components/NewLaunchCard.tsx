'use client';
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
  let cleanDomain = '';
  if (websiteUrl) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      cleanDomain = parsed.hostname.replace(/^www\./, '');
    } catch {}
  }
  const domainForPreview = cleanDomain || (slug.replace(/[^a-z0-9]/g, '') + '.com');
  const previewBanner = imageUrl || ('https://image.thum.io/get/width/600/crop/600/noanimate/https://' + domainForPreview);

  const displayTags = (tags && tags.length > 0)
    ? tags.slice(0, 4)
    : [category || 'AI Tool', 'Generative AI'].filter(Boolean);

  const displayDescription = description || tagline || 'Empirical benchmark and automated reasoning engine.';

  return (
    <div className="flex flex-col justify-between bg-white dark:bg-[#0c1017] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-shadow overflow-hidden p-3.5 sm:p-4 text-slate-800 dark:text-slate-100">
      <div className="space-y-3.5">
        <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <img
            src={previewBanner}
            alt={name + ' UI preview'}
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/600x600/0f172a/38bdf8?text=' + encodeURIComponent(name);
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
            {name}
          </h3>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase tracking-wider shrink-0">
            {pricingType || 'Free'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 min-h-[48px] content-start">
          {displayTags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#007b8a] text-white tracking-tight"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-4 leading-relaxed">
          {displayDescription}
        </p>
      </div>

      <div className="pt-4 mt-auto">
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
