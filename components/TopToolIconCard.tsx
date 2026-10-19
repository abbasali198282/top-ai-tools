import Link from 'next/link';

interface TopToolProps {
  rank: number;
  name: string;
  websiteUrl?: string;
  tagline?: string;
  slug: string;
}

export default function TopToolIconCard({
  rank,
  name,
  websiteUrl,
  tagline,
  slug,
}: TopToolProps) {
  const formattedRank = rank.toString().padStart(2, '0');

  let cleanDomain = '';
  if (websiteUrl) {
    try {
      const parsed = new URL(websiteUrl.startsWith('http') ? websiteUrl : 'https://' + websiteUrl);
      cleanDomain = parsed.hostname.replace(/^www\./, '');
    } catch {
      cleanDomain = '';
    }
  }

  const displayName = cleanDomain || (name.includes('.') ? name : name.toLowerCase().replace(/\s+/g, '') + '.ai');
  const lookupDomain = cleanDomain || name.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
  const iconSrc = 'https://www.google.com/s2/favicons?domain=' + lookupDomain + '&sz=128';

  return (
    <Link
      href={'/tools/' + slug}
      className='group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#0a1120] to-[#04070e] border border-blue-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.18)] transition-all duration-300 min-h-[175px]'
    >
      <div className='flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors'>
        <span>{formattedRank}</span>
      </div>

      <div className='my-2 flex items-center justify-center'>
        <div className='w-14 h-14 rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-700/60 shadow-md flex items-center justify-center group-hover:scale-105 group-hover:border-cyan-500/40 transition-all duration-300'>
          <img
            src={iconSrc}
            alt={name + ' logo'}
            className='w-8 h-8 object-contain'
            loading='lazy'
          />
        </div>
      </div>

      <div className='space-y-1 text-center'>
        <h3 className='text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors truncate'>
          {displayName}
        </h3>
        <p className='text-xs text-slate-400 group-hover:text-slate-300 line-clamp-1 leading-relaxed transition-colors'>
          {tagline || 'Explore benchmark results and tools.'}{' '}
          <span className='inline-block transition-transform duration-200 group-hover:translate-x-1 text-slate-300 group-hover:text-cyan-300'>
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
