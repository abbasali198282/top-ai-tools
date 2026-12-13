import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';
import { socialMeta } from '@/lib/seo';

const SUBMIT_TITLE = 'Submit an AI Tool to the Directory (2026)';
const SUBMIT_DESCRIPTION =
  'Add an AI product, model or API to the Top AI Tools directory. What we list, the requirements, and what happens after the form is submitted.';

export const metadata: Metadata = {
  title: SUBMIT_TITLE,
  description: SUBMIT_DESCRIPTION,
  alternates: { canonical: 'https://www.topai-tools.org/submit' },
  ...socialMeta({ title: SUBMIT_TITLE, description: SUBMIT_DESCRIPTION, path: '/submit' }),
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const CATEGORY_OPTIONS = [
  'LLMs & Reasoning',
  'Coding Agents',
  'Writing',
  'Marketing & Copywriting',
  'SEO',
  'Image Generation',
  'Design',
  'Video Generation',
  'Script to Video',
  'Audio & Voice',
  'Agents',
  'Workflow Automation',
  'Search',
  'Data Extraction',
  'Vector Databases',
  'Productivity',
  'Presentations',
  'LLM Infrastructure',
  'Analytics',
];

export default function SubmitPage() {
  async function handleSubmission(formData: FormData) {
    'use server';

    const name = formData.get('name')?.toString().trim();
    const website_url = formData.get('website_url')?.toString().trim();
    const category = formData.get('category')?.toString().trim() || 'LLMs & Reasoning';
    const pricing_type = formData.get('pricing_type')?.toString().trim() || 'Freemium';
    const tagline = formData.get('tagline')?.toString().trim();
    const description = formData.get('description')?.toString().trim();

    if (!name || !website_url) return;

    // Generate a clean slug
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    // Insert directly into Supabase live `tools` table. Ratings come from
    // reader reviews only; a submission cannot assign one.
    await supabase.from('tools').insert([
      {
        name,
        slug,
        website_url,
        category,
        pricing_type,
        tagline: tagline || name,
        description: description || tagline || 'Submitted software listing.',
        rating: null,
      },
    ]);

    redirect('/tools?success=true');
  }

  return (
    <div className="min-h-screen bg-[#06080e] text-slate-100 antialiased font-sans">
      <NavbarHeader />

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            ✦ Direct Directory Onboarding
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Submit Your AI Tool
          </h1>
          <p className="text-sm text-slate-400">
            List your software, agent, or API in the Top AI Tools 2026 directory instantly.
          </p>
        </div>

        <form action={handleSubmission} className="bg-[#0b101b] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tool Name *</label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. MyAITool"
                className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Official Website URL *</label>
              <input
                type="url"
                name="website_url"
                required
                placeholder="https://example.com"
                className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Category</label>
              <select
                name="category"
                className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Pricing Model</label>
              <select
                name="pricing_type"
                className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Freemium">Freemium — free tier plus paid plans</option>
                <option value="Free">Free — no paid plan required</option>
                <option value="Open Source">Open Source</option>
                <option value="Paid">Paid — trial only</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Short Tagline</label>
            <input
              type="text"
              name="tagline"
              placeholder="One-sentence description of what your tool does"
              className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Full Description</label>
            <textarea
              name="description"
              rows={4}
              placeholder="What the tool does, who it is for, and which plan a new user starts on."
              className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/20 transition cursor-pointer"
          >
            Publish Tool Listing →
          </button>
        </form>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What gets listed</h2>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-slate-400">
              <li>A working product with its own website or documentation page.</li>
              <li>Software, a hosted model, or an API that does something a visitor can try.</li>
              <li>A description longer than a slogan — at least one sentence on what it does and who it is for.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What we do not list</h2>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-slate-400">
              <li>Redirects, parked domains and dead links.</li>
              <li>Affiliate landing pages with no product behind them.</li>
              <li>Products that are not AI tools, models or APIs.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">What happens after you submit</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              The listing is published to the directory immediately and gets its own tool page, with no
              editorial queue and no fee. The site is checked when the listing is added; a listing whose
              site stops resolving can be removed later.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0b101b] p-5 space-y-2">
            <h2 className="text-sm font-black text-white">About ratings</h2>
            <p className="text-[13px] leading-relaxed text-slate-400">
              A new listing starts with no rating. Scores on the site come from reader reviews only, so
              the position in the Top 50 leaderboard is set by the editorial desk, not by the form. See
              the{' '}
              <Link href="/about" className="text-cyan-400 hover:underline">listing policy</Link>{' '}
              for how pages are written.
            </p>
          </div>
        </section>

        <p className="text-xs text-slate-500 text-center">
          Need a correction to an existing page? Email{' '}
          <a href="mailto:contact@topai-tools.org" className="text-cyan-400 hover:underline">
            contact@topai-tools.org
          </a>
          .
        </p>
      </main>
    </div>
  );
}