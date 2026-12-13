import type { Metadata } from 'next';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import OpenReviewButton from '@/components/OpenReviewButton';
import { getSiteReviews, summariseReviews, type SiteReview } from '@/lib/site-reviews';

export const dynamic = 'force-dynamic';

const BASE_URL = 'https://www.topai-tools.org';

export const metadata: Metadata = {
  title: {
    absolute: 'User Reviews of Top AI Tools 2026 | Top AI Tools',
  },
  description:
    'Read reviews submitted by visitors of Top AI Tools: how easy the site was to navigate, how clear the pricing research was, and how likely readers are to recommend it.',
  alternates: { canonical: `${BASE_URL}/reviews` },
  openGraph: {
    title: 'User Reviews of Top AI Tools 2026',
    description:
      'Visitor reviews of Top AI Tools, published as submitted: navigation, page speed, clarity and recommendation scores.',
    url: `${BASE_URL}/reviews`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'User Reviews of Top AI Tools 2026',
    description:
      'Visitor reviews of Top AI Tools, published as submitted: navigation, page speed, clarity and recommendation scores.',
  },
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function ScoreBadge({ score }: { score: number }) {
  const tone =
    score >= 9
      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
      : score >= 7
        ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
        : score >= 4
          ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
          : 'bg-rose-500/15 border-rose-500/30 text-rose-300';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-black ${tone}`}>
      {score}/10
    </span>
  );
}

function AnswerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs">
      <span className="text-slate-500 shrink-0">{label}</span>
      <span className="text-slate-200">{value}</span>
    </div>
  );
}

function ReviewCard({ review }: { review: SiteReview }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 sm:p-6 space-y-4 shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-bold text-white text-sm">{review.author_name || 'Anonymous'}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {formatDate(review.created_at)}
            {review.page_path ? ` · reviewed from ${review.page_path === '/' ? 'the homepage' : review.page_path}` : ''}
          </div>
        </div>
        <div className="text-right shrink-0">
          <ScoreBadge score={review.recommend} />
          <div className="text-[10px] text-slate-500 mt-1">recommend</div>
        </div>
      </div>

      <div className="grid gap-1.5 sm:grid-cols-2 pt-1 border-t border-slate-800/80">
        <AnswerRow label="Goal" value={review.goal} />
        <AnswerRow label="Ease" value={review.ease + '/5'} />
        <AnswerRow label="Navigation" value={review.navigation} />
        <AnswerRow label="Page speed" value={review.speed} />
        <AnswerRow label="Clarity" value={review.clarity + '/5'} />
        <AnswerRow label="Device" value={review.device} />
      </div>

      {(review.problems || review.liked || review.improve) && (
        <div className="space-y-2 pt-1">
          {review.problems && (
            <p className="text-xs leading-relaxed text-slate-300">
              <span className="font-bold text-rose-300">Problem: </span>
              {review.problems}
            </p>
          )}
          {review.liked && (
            <p className="text-xs leading-relaxed text-slate-300">
              <span className="font-bold text-emerald-300">Liked: </span>
              {review.liked}
            </p>
          )}
          {review.improve && (
            <p className="text-xs leading-relaxed text-slate-300">
              <span className="font-bold text-cyan-300">Improve: </span>
              {review.improve}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export default async function UserReviewsPage() {
  const reviews = await getSiteReviews(100);
  const stats = summariseReviews(reviews);

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        <header className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-cyan-300">
            User reviews
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            What visitors say about Top AI Tools
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Every review below was submitted by a visitor and published automatically, exactly as
            written. We do not edit ratings, remove criticism or pay for reviews.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <OpenReviewButton className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition">
              Write a review
            </OpenReviewButton>
            <span className="text-[11px] text-slate-500">
              Ten quick questions — no account needed.
            </span>
          </div>
        </header>

        {stats.count > 0 && (
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-4">
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Reviews</div>
              <div className="text-2xl font-black text-white mt-1">{stats.count}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-4">
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Recommend</div>
              <div className="text-2xl font-black text-emerald-300 mt-1">{stats.averageRecommend}/10</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-4">
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Rate 9+</div>
              <div className="text-2xl font-black text-cyan-300 mt-1">{stats.promoterShare}%</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-4">
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Ease / clarity</div>
              <div className="text-2xl font-black text-white mt-1">
                {stats.averageEase} · {stats.averageClarity}
              </div>
            </div>
          </section>
        )}

        {reviews.length > 0 ? (
          <section className="space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </section>
        ) : (
          <section className="rounded-3xl border border-slate-800 bg-[#0b101b] p-10 text-center space-y-3">
            <h2 className="text-lg font-black text-white">No reviews published yet</h2>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Be the first to tell other readers how the directory worked for you. Reviews appear
              here the moment they are submitted.
            </p>
            <OpenReviewButton className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition">
              Write the first review
            </OpenReviewButton>
          </section>
        )}

        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What these reviews cover</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              This page collects feedback on the directory itself: whether the site was easy to navigate,
              how clear the pricing research was, and whether a reader would recommend it. It is not a
              review of any AI tool listed on the site.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">How the score works</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              The recommendation score is a single 0–10 answer, shown exactly as submitted. The averages
              above are plain means of those answers; &ldquo;Rate 9+&rdquo; is the share of reviews that
              chose 9 or 10. Nothing is weighted or adjusted.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Moderation</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              Reviews publish automatically. Ratings and criticism are not edited or removed for being
              negative; a review is only taken down if it contains spam, personal data or abuse. Report a
              problem to{' '}
              <a href="mailto:contact@topai-tools.org" className="text-cyan-400 hover:underline">
                contact@topai-tools.org
              </a>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">Independence</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              No one can pay to add, change or reorder a review, and the form does not require an account
              or an email address. How listings and pages are written is set out in the{' '}
              <Link href="/about" className="text-cyan-400 hover:underline">listing policy</Link>.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-[#0b101b] p-6 text-xs text-slate-400 leading-relaxed">
          <h2 className="text-sm font-black text-white mb-2">How these reviews are collected</h2>
          <p>
            The form appears when a reader tries to leave the site, and it can be opened any time
            from the button above. Answers are stored without accounts or email addresses, and the
            name field is optional. The recommendation score is the tenth question, answered on a
            0–10 scale, and is shown exactly as submitted.
          </p>
        </section>
      </main>
    </div>
  );
}
