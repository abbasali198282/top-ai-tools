'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function NewArticlePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('AI Researcher');
  const [category, setCategory] = useState('Coding Agents');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');

    if (content.trim().length < 250) {
      setErr('Submissions must be at least 250 characters long.');
      return;
    }

    setLoading(true);

    const baseSlug = title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const html = content
      .split('\n\n')
      .map((block) => {
        const trimmed = block.trim();
        if (trimmed.startsWith('# ')) return `<h2>${trimmed.replace('# ', '')}</h2>`;
        if (trimmed.startsWith('## ')) return `<h3>${trimmed.replace('## ', '')}</h3>`;
        return `<p>${trimmed.replace(/\n/g, '<br/>')}</p>`;
      })
      .join('');

    const words = content.trim().split(/\s+/).length;
    const readTime = `${Math.max(1, Math.ceil(words / 200))} min read`;

    const { error } = await supabase.from('articles').insert([
      {
        slug,
        title,
        excerpt: excerpt || title,
        meta_description: excerpt || `${title} - Published on Top AI Tools.`,
        content: html,
        author_name: authorName,
        author_role: authorRole,
        category,
        read_time: readTime,
        is_ai_generated: false,
        published_at: new Date().toISOString(),
      },
    ]);

    setLoading(false);

    if (error) {
      setErr(error.message);
    } else {
      router.push(`/articles/${slug}`);
    }
  }

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 py-14 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <nav className="flex items-center space-x-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-cyan-400">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-cyan-400">Articles</Link>
          <span>/</span>
          <span className="text-slate-200">New</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-black text-white">Publish Article</h1>

        {err && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
            {err}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 bg-[#0b0f19] border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Title *</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Author Name *</label>
              <input
                required
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Role</label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category *</label>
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
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Excerpt *</label>
            <input
              required
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Content *</label>
            <textarea
              required
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Use # for H2, ## for H3, and double line breaks for paragraphs."
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-cyan-500 font-mono"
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
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Publishing...' : 'Publish Live →'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}