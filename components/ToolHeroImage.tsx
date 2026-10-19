'use client';
import { useState } from 'react';

interface ToolHeroImageProps {
  src: string;
  alt: string;
  name: string;
}

export default function ToolHeroImage({ src, alt, name }: ToolHeroImageProps) {
  const [errorCount, setErrorCount] = useState(0);

  // Fallback cascade: Primary -> Microlink -> Clean Branded Gradient Card
  const cleanName = name || 'AI';
  const initials = cleanName.slice(0, 2).toUpperCase();

  const getSource = () => {
    if (errorCount === 0) return src;
    if (errorCount === 1) {
      const domain = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '') + '.com';
      return 'https://api.microlink.io?url=https%3A%2F%2F' + domain + '&screenshot=true&meta=false&embed=screenshot.url';
    }
    return null;
  };

  const currentSrc = getSource();

  if (!currentSrc || errorCount >= 2) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#1e1035] via-[#0d1627] to-[#040814] text-white text-center rounded-2xl border border-slate-700/60 shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-3">
          <span className="text-2xl font-black text-cyan-400">{initials}</span>
        </div>
        <span className="text-base font-extrabold text-white tracking-tight">{name}</span>
        <span className="text-xs text-slate-400 mt-1">Verified Platform UI</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className="w-full h-full object-cover rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.02]"
      loading="eager"
      onError={() => setErrorCount((prev) => prev + 1)}
    />
  );
}
