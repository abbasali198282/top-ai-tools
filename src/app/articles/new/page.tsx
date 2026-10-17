'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function SubmitArticlePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('AI Researcher');
  const [category, setCategory] = useState('Coding Agents');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (content.trim().length < 250) {
      setErrorMsg('Please write a substantial article (minimum 250 characters) to pass our editorial guidelines.');
      return;
    }

    setSubmitting(true);

    const baseSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const formattedHtml = content
      .split('\n\n')
      .map((block) => {
        const trimmed = block.trim();
        if (trimmed.startsWith('# ')) {
          return `<h2>${trimmed.replace('# ', '')}</h2>`;
        }
        if (trimmed.startsWith('## ')) {
          return `<h3>${trimmed.replace('## ', '')}</h3>`;
        }
        return `<p>${trimmed.replace(/\n/g, '<br/>')}</p>`;
      })
      .join('');

    const words = content.trim().split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(words / 200));

    const { error } = await supabase.from('articles').insert([
      {
        slug,
        title,
        excerpt: excerpt || title,
        meta_description: excerpt || `${title} - In-depth editorial analysis on Top AI Tools.`,
        content: formattedHtml,
        author_name: authorName,
        author_role: authorRole,
        category,
        read_time: `${readTimeMinutes} min read`,
        is_ai_generated: false,
        published_at: new Date().toISOString(),
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      router.push(`/articles/${slug}`);
    }
  }

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 font-sans py-14 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-cyan-400">Articles</Link>
          <span>/</span>
          <span className="text-slate-200">Publish Article</span>
        </nav>

        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Publish an Editorial Analysis</h1>
          <p className="text-xs text-slate-400 mt-2">
            Submit benchmarks, architectural write-ups, or workflow breakdowns. All published submissions are indexed across the platform.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 bg-[#0b0f19] border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Article Title *</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Profiling Multi-File AST Context Parsing in Modern Coding Copilots"
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name *</label>
              <input
                required
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Marcus Vance"
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Role / Headline</label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                placeholder="e.g. Staff ML Engineer"
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Primary Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="Coding Agents">Coding Agents</option>
                <option value="LLMs & Reasoning">LLMs & Reasoning</option>
                <option value="Productivity">Productivity</option>
                <option value="Audio & Voice">Audio & Voice</option>
                <option value="Image Generation">Image Generation</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Article Excerpt (SEO Summary) *</label>
            <input
              required
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="1-2 sentences summarizing benchmark findings and takeaways..."
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Article Body (Supports # and ## for Headings) *</label>
            <textarea
              required
              rows={14}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your analysis here. Separate paragraphs with double line breaks.&#10;&#10;## 1. Latency & Test Methodology&#10;In our test environment...&#10;&#10;## 2. Benchmark Findings&#10;We observed that..."
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-cyan-500 leading-relaxed font-mono"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <Link
              href="/articles"
              className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Verifying & Publishing...' : 'Publish Article Live →'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}