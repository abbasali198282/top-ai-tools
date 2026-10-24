'use client';

import React, { useState } from 'react';

interface VideoItem {
  id: string;
  title: string;
}

export default function ToolVideoEmbed({ toolName, slug }: { toolName: string; slug: string }) {
  const VIDEO_LIBRARY: Record<string, VideoItem[]> = {
    'deepl': [
      { id: 'JVlSxtcMqPs', title: '1. Official DeepL Translator Walkthrough' },
      { id: 'N5lY9bPU_iA', title: '2. DeepL Beginner Tutorial (Step-by-Step)' },
      { id: 'bL_EjyBaUoc', title: '3. DeepL API Integration & Multilingual Workflows' },
      { id: '6g0N9G_F-sw', title: '4. Python & Automated Translation with DeepL' },
      { id: 'LPymoWlW4dc', title: '5. DeepL Translator Comprehensive Review' },
    ],
    'chatgpt': [
      { id: 'poM2n8fBcag', title: '1. ChatGPT 2026 Full Beginner Guide' },
      { id: 'Zv6ez_v0Gk8', title: '2. Advanced Voice Mode Demo & Setup' },
      { id: 'uB4mdwa7KXM', title: '3. Complete GPT-4o Deep Dive Tutorial' },
      { id: 'RiRGzV47cbM', title: '4. GPT-4o Multimodal Walkthrough' },
      { id: 'h159eK6Ho-c', title: '5. Advanced Productivity & Canvas Tricks' },
    ],
    'claude-3-5-sonnet': [
      { id: 'WSPChlfxJyA', title: '1. Full Claude Tutorial (Beginner to Advanced)' },
      { id: '9YGg4JaVN4w', title: '2. Claude Artifacts Masterclass' },
      { id: 'r2vYObllqJU', title: '3. Step-by-Step Claude AI Guide' },
      { id: '1PRcdCu8n6M', title: '4. How to Use Artifacts for Code & UI' },
      { id: 'kyB68hS-vco', title: '5. Complete Anthropic Claude Walkthrough' },
    ],
    'midjourney': [
      { id: 'xoZG5WQbgMw', title: '1. Midjourney 2026 Beginner Guide' },
      { id: 'hZv1KGDHW7c', title: '2. Master Midjourney Full Course' },
      { id: 'aodE4be2t-g', title: '3. Complete Web Editor Walkthrough' },
      { id: 'E2XJgyWARW8', title: '4. ChatGPT + Midjourney Prompting' },
      { id: '3IofQap_86k', title: '5. Book Illustration & Consistent Characters' },
    ],
    'v0': [{ id: 'cyFVtaLy-bA', title: 'Build Fullstack Apps with v0' }],
    'v0-by-vercel': [{ id: 'cyFVtaLy-bA', title: 'Build Fullstack Apps with v0' }],
    'huggingface': [{ id: 'qP9mbY3wuWk', title: 'What is Hugging Face?' }],
    'superhuman-ai': [{ id: 'zUCweoMODiU', title: 'How to use Superhuman AI' }],
    'superhuman': [{ id: 'zUCweoMODiU', title: 'How to use Superhuman AI' }],
    'perplexity': [{ id: 'd1b9j2vW3dM', title: 'Perplexity AI Search Deep Dive' }],
    'groq': [{ id: 'y3lF9m8Q2wE', title: 'Groq LPU Architecture' }],
  };

  const videos = VIDEO_LIBRARY[slug];
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  if (!videos || videos.length === 0) return null;

  const currentVideo = videos[activeVideoIndex] || videos[0];

  return (
    <div className="mt-4 p-4 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
          <span>🎬</span> Product Demos &amp; Tutorials
        </h3>
        {videos.length > 1 && (
          <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded-full">
            {videos.length} Videos
          </span>
        )}
      </div>

      <p className="text-[11px] text-slate-400 leading-snug">
        Watch {toolName} in action to explore real-time features and developer workflows:
      </p>

      {/* Responsive Video Frame */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-black">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${currentVideo.id}`}
          title={currentVideo.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Multi-Video Selector */}
      {videos.length > 1 && (
        <div className="pt-2 border-t border-slate-800/60 space-y-1.5">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Select Tutorial:</p>
          <div className="flex flex-col gap-1 max-h-36 overflow-y-auto pr-1">
            {videos.map((vid, idx) => (
              <button
                key={vid.id}
                onClick={() => setActiveVideoIndex(idx)}
                className={`text-left text-[11px] px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between ${
                  activeVideoIndex === idx
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span className="truncate">{vid.title}</span>
                {activeVideoIndex === idx && <span className="text-[10px] text-cyan-400">Playing</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}