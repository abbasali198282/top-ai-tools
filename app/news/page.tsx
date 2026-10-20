'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

interface NewsItem {
  id: string;
  title: string;
  category: 'All' | 'AI' | 'Technology' | 'Health' | 'Business' | 'Robotics';
  date: string;
  summary: string;
  source: string;
  sourceUrl: string;
}

const ALL_NEWS: NewsItem[] = [
  {
    id: 'deepseek-r1-benchmark-lead',
    title: 'DeepSeek R1 Leads Global Reasoning Benchmarks in Complex Logic & Code Proofs',
    category: 'AI',
    date: 'Oct 2026',
    summary: 'The open-weights architecture continues to demonstrate performance parity with proprietary frontier models, reducing API reasoning costs by over 70% across enterprise workflows.',
    source: 'DeepSeek Research',
    sourceUrl: 'https://github.com/deepseek-ai'
  },
  {
    id: 'health-ai-clinical-multimodal-oncology',
    title: 'FDA Grants Breakthrough Clearance to Multi-Modal AI Oncology Detection System',
    category: 'Health',
    date: 'Oct 2026',
    summary: 'Clinical trial data across 40 hospitals demonstrates a 42% reduction in early-stage lung and breast tissue diagnostic errors when evaluated alongside radiologists.',
    source: 'HealthTech Journal',
    sourceUrl: 'https://www.nature.com'
  },
  {
    id: 'claude-3-5-sonnet-computer-use',
    title: 'Anthropic Launches Sandboxed Enterprise Environment for Claude 3.5 Computer Use',
    category: 'Technology',
    date: 'Oct 2026',
    summary: 'Developers receive fine-grained permissions and real-time screen inspection tooling to automate complex multi-app browser and desktop flows.',
    source: 'Anthropic Engineering',
    sourceUrl: 'https://www.anthropic.com/news'
  },
  {
    id: 'business-enterprise-agent-roi-surge',
    title: 'Fortune 500 Enterprises Report 3.2x Productivity Gain from Autonomous Agent Suites',
    category: 'Business',
    date: 'Oct 2026',
    summary: 'Automated contract auditing, compliance filings, and supplier reconciliation pipelines accelerate back-office operations with near-zero error rates.',
    source: 'Bloomberg Technology',
    sourceUrl: 'https://www.bloomberg.com'
  },
  {
    id: 'humanoid-bipedal-robotics-edge-inference',
    title: 'Automakers Deploy Bipedal Humanoid Robots Running On-Device Neural Vision Engines',
    category: 'Robotics',
    date: 'Oct 2026',
    summary: 'Sub-15ms edge inference allows factory robots to adjust parts placement dynamically on live automotive chassis assembly lines.',
    source: 'Robotics World Report',
    sourceUrl: 'https://spectrum.ieee.org'
  },
  {
    id: 'openai-o1-code-verification',
    title: 'OpenAI Deploys Automated Static and Unit-Test Verification in o1 Reasoning Engine',
    category: 'AI',
    date: 'Oct 2026',
    summary: 'Code generation pipelines now validate logic in sandboxed test suites before returning solutions to developer editors.',
    source: 'OpenAI Newsroom',
    sourceUrl: 'https://openai.com/index'
  },
  {
    id: 'quantum-hybrid-cloud-encryption',
    title: 'Major Cloud Providers Begin Rolling Out Post-Quantum Hybrid Encryption Standards',
    category: 'Technology',
    date: 'Oct 2026',
    summary: 'New lattice-based cryptographic algorithms protect critical infrastructure against quantum-assisted decryption attacks ahead of regulatory deadlines.',
    source: 'TechCrunch Enterprise',
    sourceUrl: 'https://techcrunch.com'
  },
  {
    id: 'digital-therapeutics-ai-sleep-management',
    title: 'Digital Therapeutics Platform Uses Circadian AI to Resolve Chronic Insomnia Patterns',
    category: 'Health',
    date: 'Oct 2026',
    summary: 'Wearable biometric data feeds adaptive stimulus-control protocols, outperforming traditional pharmaceutical sleep aids in clinical trials.',
    source: 'MedPage Today',
    sourceUrl: 'https://www.medpagetoday.com'
  }
];

const CATEGORIES: ('All' | 'AI' | 'Technology' | 'Health' | 'Business' | 'Robotics')[] = [
  'All', 'AI', 'Technology', 'Health', 'Business', 'Robotics'
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'AI' | 'Technology' | 'Health' | 'Business' | 'Robotics'>('All');

  const filteredNews = selectedCategory === 'All'
    ? ALL_NEWS
    : ALL_NEWS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <header className="border-b border-slate-800/80 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            Live Intelligence Feed • AI, Technology, Health, Business &amp; Robotics
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Breaking Industry News &amp; Archives
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-3xl leading-relaxed">
            Multi-sector coverage tracking foundation releases, clinical breakthroughs, autonomous robotics, and enterprise tech.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {cat === 'All' ? '🌐 All Sectors' : cat}
              </button>
            ))}
          </div>
        </header>

        {/* News Feed List */}
        <div className="space-y-4">
          {filteredNews.map((news) => (
            <article
              key={news.id}
              className="bg-[#0b101b] border border-slate-800 hover:border-slate-700/80 rounded-2xl p-6 transition flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                    {news.category}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{news.date}</span>
                  <span className="text-xs text-slate-600">•</span>
                  <span className="text-xs text-slate-400 font-medium">Via {news.source}</span>
                </div>

                <Link href={`/news/${news.id}`} className="block group">
                  <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    {news.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {news.summary}
                </p>
              </div>

              {/* Action Buttons: Full Story & Source */}
              <div className="shrink-0 flex items-center gap-2.5">
                <Link
                  href={`/news/${news.id}`}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Full Story</span>
                  <svg className="w-3.5 h-3.5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <a
                  href={news.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Source</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}