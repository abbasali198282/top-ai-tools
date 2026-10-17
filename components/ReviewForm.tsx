'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Review {
  id: string;
  tool_id: string;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface Props {
  toolId: string;
  initialReviews?: Review[];
}

export default function ReviewForm({ toolId, initialReviews = [] }: Props) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Realtime Supabase Subscription
  useEffect(() => {
    const channel = supabase
      .channel(`realtime:reviews:${toolId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'reviews',
          filter: `tool_id=eq.${toolId}`,
        },
        (payload) => {
          const newReview = payload.new as Review;
          setReviews((prev) => [newReview, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toolId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const { error } = await supabase.from('reviews').insert([
      {
        tool_id: toolId,
        author_name: authorName,
        rating: Number(rating),
        comment: comment,
      },
    ]);

    setSubmitting(false);

    if (!error) {
      setSuccess(true);
      setAuthorName('');
      setComment('');
      setTimeout(() => setSuccess(false), 3000);
    }
  }

  return (
    <div className="space-y-8">
      {/* Review Submission Form */}
      <div className="p-6 rounded-2xl bg-[#0b0f19] border border-slate-800">
        <h3 className="text-lg font-bold text-white mb-1">Post a Verified Review</h3>
        <p className="text-xs text-slate-400 mb-4">
          Share your hands-on benchmarks, workflow impressions, and latency notes.
        </p>

        {success && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl">
            ✓ Review posted and synced to live benchmarks!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Your Name</label>
              <input
                required
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-medium mb-1">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value={5}>★★★★★ (5.0 - Exceptional)</option>
                <option value={4}>★★★★☆ (4.0 - Strong Performer)</option>
                <option value={3}>★★★☆☆ (3.0 - Average)</option>
                <option value={2}>★★☆☆☆ (2.0 - High Latency / Flawed)</option>
                <option value={1}>★☆☆☆☆ (1.0 - Not Recommended)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Review & Benchmark Feedback</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Detail your context lengths, speed, hallucination rates, or pricing value..."
              className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-cyan-400/20 transition cursor-pointer disabled:opacity-50"
          >
            {submitting ? 'Broadcasting...' : 'Post Review →'}
          </button>
        </form>
      </div>

      {/* Live Streamed Reviews List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-white">
            Community Takes ({reviews.length})
          </h4>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Realtime Stream Active
          </span>
        </div>

        {reviews.length > 0 ? (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-xl bg-[#090d16] border border-slate-800/80 text-xs space-y-1.5"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-200">{rev.author_name}</span>
                <span className="text-amber-400 font-bold">★ {rev.rating}.0</span>
              </div>
              <p className="text-slate-400 leading-relaxed">{rev.comment}</p>
              <span className="text-[10px] text-slate-600 block">
                {new Date(rev.created_at).toLocaleDateString()}
              </span>
            </div>
          ))
        ) : (
          <div className="p-6 rounded-xl border border-slate-800/60 text-center text-slate-500 text-xs">
            No community takes recorded yet. Be the first to evaluate this model!
          </div>
        )}
      </div>
    </div>
  );
}