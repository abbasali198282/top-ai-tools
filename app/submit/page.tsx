import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import NavbarHeader from '@/components/NavbarHeader';

export const metadata: Metadata = {
  title: 'Submit Your AI Tool | Top AI Tools 2026',
  description: 'Submit your artificial intelligence software, model, or API to be benchmarked and listed in the Top AI Tools directory.',
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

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

    // Insert directly into Supabase live `tools` table
    await supabase.from('tools').insert([
      {
        name,
        slug,
        website_url,
        category,
        pricing_type,
        tagline: tagline || name,
        description: description || tagline || 'Submitted software listing.',
        rating: 4.5,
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
                <option value="LLMs & Reasoning">LLMs & Reasoning</option>
                <option value="Coding Agents">Coding Agents</option>
                <option value="Image Generation">Image Generation</option>
                <option value="Audio & Voice">Audio & Voice</option>
                <option value="Productivity">Productivity</option>
                <option value="Automation">Automation</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Pricing Model</label>
              <select
                name="pricing_type"
                className="w-full bg-[#06080e] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Freemium">Freemium</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
                <option value="Open Source">Open Source</option>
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
              placeholder="Detailed breakdown of features, use cases, and benchmarks..."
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
      </main>
    </div>
  );
}