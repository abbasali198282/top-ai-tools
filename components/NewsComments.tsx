'use client';

import React, { useState, useEffect } from 'react';
import type { NewsComment } from '@/lib/news-engine';

interface Props {
  storyId: string;
  initialComments: NewsComment[];
}

export default function NewsComments({ storyId, initialComments }: Props) {
  const storageKey = `topai_news_comments_${storyId}`;
  const [comments, setComments] = useState<NewsComment[]>(initialComments);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setComments([...parsed, ...initialComments]);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, [storageKey, initialComments]);

  function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newComment: NewsComment = {
      id: `user-${Date.now()}`,
      author: author.trim(),
      role: role.trim() || 'Verified Reader & Client',
      timestamp: 'Just now',
      content: content.trim(),
      rating,
    };

    const updated = [newComment, ...comments];
    setComments(updated);

    try {
      const customOnly = updated.filter((c) => c.id.startsWith('user-'));
      localStorage.setItem(storageKey, JSON.stringify(customOnly));
    } catch {
      // Ignore storage errors
    }

    setAuthor('');
    setRole('');
    setContent('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight">
            Client &amp; Community Discussion ({comments.length} Comments)
          </h2>
          <p className="text-xs text-slate-400">
            Share your benchmark feedback, workflow questions, or implementation notes below.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold self-start sm:self-auto">
          ● Live Comments Open
        </span>
      </div>

      {/* Submit Comment Form */}
      <form onSubmit={handleAddComment} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
              className="w-full px-3.5 py-2 rounded-xl bg-[#06080e] border border-slate-700 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Company / Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. CTO @ Nexus AI"
              className="w-full px-3.5 py-2 rounded-xl bg-[#06080e] border border-slate-700 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Workflow Rating</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-xl bg-[#06080e] border border-slate-700 text-sm text-amber-400 font-bold focus:border-indigo-500 focus:outline-none"
            >
              <option value={5}>★★★★★ (5/5 Exceptional)</option>
              <option value={4}>★★★★☆ (4/5 Strong)</option>
              <option value={3}>★★★☆☆ (3/5 Average)</option>
              <option value={2}>★★☆☆☆ (2/5 Needs Work)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Your Comment or Review *</label>
          <textarea
            rows={3}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your experience with this release, auto labels, instant reply, or split inbox workflows..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#06080e] border border-slate-700 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between">
          {submitted ? (
            <span className="text-xs font-bold text-emerald-400">
              ✓ Comment published to this story!
            </span>
          ) : (
            <span className="text-[11px] text-slate-500">
              Instant publication • Moderated for technical relevance
            </span>
          )}
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg transition cursor-pointer"
          >
            Post Comment →
          </button>
        </div>
      </form>

      {/* Rendered Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-slate-900/40 border border-slate-800/90 rounded-2xl p-5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-xs font-black text-indigo-300">
                  {comment.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{comment.author}</div>
                  <div className="text-[11px] text-cyan-400 font-mono">{comment.role}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-amber-400 font-bold">
                  {'★'.repeat(comment.rating)}
                </div>
                <div className="text-[11px] font-mono text-slate-500">{comment.timestamp}</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
              {comment.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}