'use client';

import React, { useState } from 'react';

export default function EmbedBadgeModal({ toolName, slug }: { toolName: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  
  const snippet = `<a href="https://www.topai-tools.org/tools/${slug}" target="_blank" rel="noopener">
  <img src="https://www.topai-tools.org/badges/verified-2026.svg" alt="Featured on Top AI Tools 2026 Directory" width="220" height="54" />
</a>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mt-8 p-5 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-white flex items-center gap-2">
          <span>🏆</span> Feature this Award on Your Website
        </h4>
        <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Official 2026 Badge
        </span>
      </div>
      
      <p className="text-xs text-slate-400">
        Are you part of the {toolName} team? Embed your verified benchmark badge on your landing page or press kit:
      </p>

      {/* Visual Preview */}
      <div className="py-2 flex items-center justify-center bg-[#07090e] rounded-xl border border-slate-800/60">
        <img 
          src="/badges/verified-2026.svg" 
          alt="Verified on Top AI Tools 2026" 
          width="220" 
          height="54" 
        />
      </div>

      {/* Code Snippet Box */}
      <div className="relative">
        <pre className="p-3 bg-[#05070a] rounded-lg border border-slate-800 text-[11px] text-slate-300 font-mono overflow-x-auto whitespace-pre-wrap">
          {snippet}
        </pre>
        <button
          onClick={copyToClipboard}
          className="absolute top-2 right-2 px-3 py-1.5 rounded-md text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-sm"
        >
          {copied ? 'Copied! ✓' : 'Copy HTML'}
        </button>
      </div>
    </div>
  );
}