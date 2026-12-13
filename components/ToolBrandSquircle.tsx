'use client';
import { useState } from 'react';

interface ToolBrandSquircleProps {
  name: string;
  domain?: string;
  tagline?: string;
  rank?: number | string;
  className?: string;
  size?: 'card' | 'detail';
}

export default function ToolBrandSquircle({
  name,
  domain,
  tagline,
  rank,
  className = '',
  size = 'card',
}: ToolBrandSquircleProps) {
  const [imgFailed, setImgFailed] = useState(false);

  let resolvedDomain = domain || '';
  if (!resolvedDomain) {
    resolvedDomain = name.toLowerCase().split(' ')[0].replace(/[^a-z0-9]/g, '') + '.com';
  }

  const ddgFavicon = 'https://icons.duckduckgo.com/ip3/' + resolvedDomain + '.ico';
  const googleFavicon = 'https://www.google.com/s2/favicons?domain=' + resolvedDomain + '&sz=128';

  const initials = name.slice(0, 2).toUpperCase();
  const displayRank = rank ? (typeof rank === 'number' && rank < 10 ? '0' + rank : String(rank)) : null;
  const isDetail = size === 'detail';

  const containerClasses = 'relative w-full aspect-[4/3] rounded-2xl bg-[#090d16] border border-slate-800 p-4 sm:p-5 flex flex-col justify-between items-center text-center overflow-hidden shadow-inner select-none ' + className;
  const logoBoxClasses = (isDetail ? 'w-20 h-20 rounded-2xl p-3' : 'w-14 h-14 rounded-2xl p-2') + ' bg-white/10 border border-white/15 flex items-center justify-center backdrop-blur-md shadow-lg my-auto transition-transform hover:scale-105 duration-200';
  const logoImgClasses = (isDetail ? 'w-12 h-12' : 'w-8 h-8') + ' object-contain rounded-lg';
  const initialsClasses = (isDetail ? 'text-2xl' : 'text-base') + ' font-black text-cyan-400 font-mono';
  const titleClasses = (isDetail ? 'text-xl sm:text-2xl' : 'text-base') + ' font-extrabold text-white tracking-tight truncate';
  const taglineClasses = (isDetail ? 'text-xs sm:text-sm' : 'text-[11px]') + ' text-slate-400 truncate max-w-full';

  return (
    <div className={containerClasses}>
      <div className="w-full flex justify-between items-center">
        {displayRank ? (
          <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
            {displayRank}
          </span>
        ) : (
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
            Verified listing
          </span>
        )}
        <span className="text-[10px] text-slate-500 font-mono">2026</span>
      </div>

      <div className={logoBoxClasses}>
        {!imgFailed ? (
          <img
            src={ddgFavicon}
            alt={name + ' icon'}
            width={isDetail ? 48 : 32}
            height={isDetail ? 48 : 32}
            className={logoImgClasses}
            loading="eager"
            onError={(e) => {
              if (e.currentTarget.src !== googleFavicon) {
                e.currentTarget.src = googleFavicon;
              } else {
                setImgFailed(true);
              }
            }}
          />
        ) : (
          <span className={initialsClasses}>
            {initials}
          </span>
        )}
      </div>

      <div className="space-y-0.5 w-full px-1">
        <h3 className={titleClasses}>
          {name}
        </h3>
        {tagline && (
          <p className={taglineClasses}>
            {tagline}
          </p>
        )}
      </div>
    </div>
  );
}
