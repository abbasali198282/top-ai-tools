import React from 'react';

export default function ToolVideoEmbed({ toolName, slug }: { toolName: string; slug: string }) {
  // Verified official YouTube video IDs
  const VIDEO_IDS: Record<string, string> = {
    'v0': 'cyFVtaLy-bA',               // Official Vercel: Build a fullstack app with v0
    'v0-by-vercel': 'cyFVtaLy-bA',
    'huggingface': 'qP9mbY3wuWk',       // Official Hugging Face: Models, Datasets & Spaces
    'superhuman-ai': 'zUCweoMODiU',    // Official Superhuman AI walkthrough
    'superhuman': 'zUCweoMODiU',
    'chatgpt': '0x7e_2l_sD4',
    'claude-3-5-sonnet': '1L0bM4sJg38',
    'perplexity': 'd1b9j2vW3dM',
    'groq': 'y3lF9m8Q2wE',
  };

  const videoId = VIDEO_IDS[slug];
  if (!videoId) return null;

  return (
    <div className="mt-4 p-4 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-3">
      <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
        <span>🎬</span> Product Demo &amp; Walkthrough
      </h3>
      <p className="text-[11px] text-slate-400 leading-snug">
        Watch {toolName} in action to explore real-time features and developer workflows:
      </p>
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-black">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={`${toolName} Video Walkthrough`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
}