'use client';

import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ReviewForm({ toolId }: { toolId: string }) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!author || !comment) return;
    setStatus('submitting');

    const { error } = await supabase.from('reviews').insert({
      tool_id: toolId,
      author_name: author,
      rating: Number(rating),
      comment: comment,
    });

    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setAuthor('');
      setComment('');
    }
  }

  return (
    <div className="mt-8 p-6 bg-[#0c1017] border border-slate-800 rounded-2xl">
      <h3 className="text-lg font-bold text-white mb-4">Leave a Verified Review</h3>
      {status === 'success' ? (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-sm">
          Thank you! Your benchmark rating and review have been recorded.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Alex M."
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value={5}>5 Stars - Outstanding</option>
                <option value={4}>4 Stars - Solid Capability</option>
                <option value={3}>3 Stars - Average / Needs Work</option>
                <option value={2}>2 Stars - Subpar Experience</option>
                <option value={1}>1 Star - Not Recommended</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Review & Benchmark Feedback</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Detail your experience with latency, pricing, or ease of integration..."
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition disabled:opacity-50"
          >
            {status === 'submitting' ? 'Submitting...' : 'Post Review'}
          </button>
          {status === 'error' && (
            <p className="text-xs text-rose-400 mt-2">Could not submit review. Please try again.</p>
          )}
        </form>
      )}
    </div>
  );
}