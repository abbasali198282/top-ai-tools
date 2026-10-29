'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';

export interface CompareTool {
  slug: string;
  name: string;
  tagline: string | null;
  category: string | null;
  pricing_type: string | null;
  starting_price: string | null;
  api_available: boolean | null;
  no_cc_required: boolean | null;
  best_for: string | null;
  features: string[] | null;
  rating: number | null;
  review_count: number | null;
  website_url: string | null;
}

interface Props {
  tools: CompareTool[];
}

const GROUPS: { label: string; members: string[] }[] = [
  { label: 'Writing, marketing & SEO', members: ['Writing', 'Marketing & Copywriting', 'Marketing', 'SEO'] },
  { label: 'Coding agents', members: ['Coding Agents'] },
  { label: 'LLMs & chat assistants', members: ['LLMs & Reasoning', 'LLMs', 'Entertainment & Chat'] },
  { label: 'Image & design', members: ['Image Generation', 'Design'] },
  { label: 'Video generation', members: ['Video Generation', 'Video', 'Photo & Video'] },
  { label: 'Audio & voice', members: ['Audio & Voice', 'Audio', 'Transcription'] },
  { label: 'Agents & automation', members: ['Agents', 'Workflow Automation', 'Automation'] },
  { label: 'Search & data', members: ['Search', 'Data Extraction', 'Vector Databases', 'Enterprise Search'] },
  { label: 'Productivity', members: ['Productivity', 'Presentations', 'Meetings'] },
  { label: 'Infrastructure', members: ['LLM Infrastructure', 'Cloud', 'MLOps', 'LLM Frameworks', 'Model Hosting'] },
];

function hostOf(url: string | null): string {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function priceLabel(tool: CompareTool): string {
  if (!tool.starting_price) return 'On vendor site';
  if (tool.starting_price === '$0') return 'Free';
  return tool.starting_price;
}

function apiLabel(value: boolean | null): string {
  if (value === true) return 'Available';
  if (value === false) return 'Not offered';
  return 'Not stated';
}

function cardLabel(value: boolean | null): string {
  if (value === true) return 'No card required';
  if (value === false) return 'Card required';
  return 'Not stated';
}

function ToolMark({ name, url, size = 40 }: { name: string; url: string | null; size?: number }) {
  const [failed, setFailed] = useState(false);
  const host = hostOf(url);
  const src = host ? `https://icons.duckduckgo.com/ip3/${host}.ico` : '';
  const initials = name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'AI';

  return (
    <span
      className="shrink-0 rounded-xl border border-white/10 bg-slate-900 flex items-center justify-center overflow-hidden"
      style={{ width: size, height: size }}
    >
      {!failed && src ? (
        <img
          src={src}
          alt=""
          width={Math.round(size * 0.6)}
          height={Math.round(size * 0.6)}
          className="object-contain"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-[11px] font-black text-cyan-300">{initials}</span>
      )}
    </span>
  );
}

function StepBadge({ n }: { n: number }) {
  return (
    <span className="w-6 h-6 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-[11px] font-black flex items-center justify-center shrink-0">
      {n}
    </span>
  );
}

export default function ComparisonBuilder({ tools }: Props) {
  const [category, setCategory] = useState('all');
  const [count, setCount] = useState<2 | 3 | 4>(2);
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(24);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  // Build grouped options from the live data, plus any unmapped category as-is.
  const options = useMemo(() => {
    const present = new Set(tools.map((t) => t.category).filter(Boolean) as string[]);
    const mapped = new Set(GROUPS.flatMap((g) => g.members));
    const list = GROUPS.filter((g) => g.members.some((m) => present.has(m))).map((g) => ({
      value: g.label,
      label: g.label,
      members: g.members,
    }));
    for (const raw of Array.from(present).sort()) {
      if (!mapped.has(raw)) list.push({ value: raw, label: raw, members: [raw] });
    }
    return list;
  }, [tools]);

  const activeMembers = useMemo(() => {
    if (category === 'all') return null;
    return options.find((o) => o.value === category)?.members || null;
  }, [category, options]);

  const pool = useMemo(() => {
    const base = activeMembers
      ? tools.filter((t) => t.category && activeMembers.includes(t.category))
      : tools;
    const q = query.trim().toLowerCase();
    const filtered = q
      ? base.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            (t.tagline || '').toLowerCase().includes(q) ||
            (t.category || '').toLowerCase().includes(q)
        )
      : base;
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [tools, activeMembers, query]);

  const chosen = useMemo(
    () => selected.map((slug) => tools.find((t) => t.slug === slug)).filter(Boolean) as CompareTool[],
    [selected, tools]
  );

  // The picker starts with a readable page of tools; the rest load on demand so the
  // page stays short on phones where the grid collapses to a single column.
  const shown = useMemo(() => pool.slice(0, visible), [pool, visible]);

  // Restore a shared comparison from the URL once on mount.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('tools');
    if (!raw) return;
    const valid = raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => tools.some((t) => t.slug === s))
      .slice(0, 4);
    if (valid.length >= 2) {
      setSelected(valid);
      setCount(valid.length as 2 | 3 | 4);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selected.length >= 2) url.searchParams.set('tools', selected.join(','));
    else url.searchParams.delete('tools');
    window.history.replaceState(null, '', url.toString());
  }, [selected]);

  function toggle(slug: string) {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= count) return prev;
      const next = [...prev, slug];
      if (next.length === count) {
        window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
      return next;
    });
  }

  function pickCount(next: 2 | 3 | 4) {
    setCount(next);
    setSelected((prev) => prev.slice(0, next));
  }

  function reset() {
    setSelected([]);
    setQuery('');
    setCategory('all');
    setCopied(false);
    setVisible(24);
  }

  async function copyLink() {
    try {
      const url = `${window.location.origin}/compare?tools=${selected.join(',')}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const apiCount = chosen.filter((t) => t.api_available === true).length;
  const freeCount = chosen.filter(
    (t) => (t.pricing_type || '').toLowerCase().includes('free') || (t.pricing_type || '').toLowerCase().includes('open source')
  ).length;

  return (
    <div className="flex flex-col gap-10">
      {/* Step 1 + 2: category and count */}
      <section className="order-1 rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0b101b] via-[#0a0e18] to-[#0b101b] p-5 sm:p-7 shadow-xl space-y-6">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-2">
            <label htmlFor="compare-category" className="flex items-center gap-2 text-sm font-bold text-white">
              <StepBadge n={1} /> Choose a category
            </label>
            <div className="relative">
              <select
                id="compare-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSelected([]);
                  setVisible(24);
                }}
                className="w-full appearance-none rounded-xl border border-slate-700 bg-[#070a11] px-4 py-3 pr-10 text-sm font-semibold text-slate-100 outline-none transition focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="all">All categories ({tools.length} tools)</option>
                {options.map((o) => {
                  const n = tools.filter((t) => t.category && o.members.includes(t.category)).length;
                  return (
                    <option key={o.value} value={o.value}>
                      {o.label} ({n})
                    </option>
                  );
                })}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
                ▾
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-bold text-white">
              <StepBadge n={2} /> How many tools?
            </span>
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-700 bg-[#070a11] p-1.5">
              {([2, 3, 4] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => pickCount(n)}
                  aria-pressed={count === n}
                  className={
                    'rounded-lg px-3 py-2 text-sm font-black transition ' +
                    (count === n
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60')
                  }
                >
                  {n} tools
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Selected</span>
          {chosen.length === 0 ? (
            <span className="text-xs text-slate-500">
              Pick {count} tools below to build the comparison.
            </span>
          ) : (
            chosen.map((t) => (
              <span
                key={t.slug}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200"
              >
                {t.name}
                <button
                  type="button"
                  onClick={() => toggle(t.slug)}
                  aria-label={`Remove ${t.name}`}
                  className="text-cyan-300/70 hover:text-white"
                >
                  ×
                </button>
              </span>
            ))
          )}
          <span className="ml-auto text-xs font-mono text-slate-500">
            {chosen.length}/{count} selected
          </span>
        </div>
      </section>

      {/* Step 3: picker */}
      <section className={`min-w-0 space-y-4 ${chosen.length >= 2 ? 'order-3' : 'order-2'}`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <StepBadge n={3} />
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">Pick your tools</h2>
            <span className="rounded-full border border-slate-700 bg-slate-800/40 px-2.5 py-0.5 text-[11px] text-slate-400 font-mono">
              {shown.length} of {pool.length}
            </span>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(24);
            }}
            placeholder="Search this category…"
            className="w-full sm:w-72 rounded-xl border border-slate-700 bg-[#070a11] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>

        {pool.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0b0f16] p-6 text-sm text-slate-400">
            No tools match this search. Try another category.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {shown.map((t) => {
              const active = selected.includes(t.slug);
              const blocked = !active && selected.length >= count;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => toggle(t.slug)}
                  disabled={blocked}
                  aria-pressed={active}
                  className={
                    'group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ' +
                    (active
                      ? 'border-cyan-500/60 bg-cyan-500/[0.08] shadow-lg shadow-cyan-500/10'
                      : blocked
                        ? 'border-slate-800 bg-[#0a0e16] opacity-45 cursor-not-allowed'
                        : 'border-slate-800 bg-[#0b0f16] hover:border-slate-600 hover:bg-[#0d121c]')
                  }
                >
                  <ToolMark name={t.name} url={t.website_url} size={34} />
                  <span className="min-w-0 flex-1">
                    <span
                      className="block text-sm font-bold leading-snug text-white line-clamp-2"
                      title={t.name}
                    >
                      {t.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-slate-400">
                      {t.category || 'Uncategorised'}
                    </span>
                    <span className="mt-1 block truncate text-[11px] text-slate-500">{priceLabel(t)}</span>
                  </span>
                  <span
                    className={
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] font-black ' +
                      (active
                        ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                        : 'border-slate-600 text-transparent group-hover:border-slate-400')
                    }
                    aria-hidden
                  >
                    ✓
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {pool.length > shown.length ? (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setVisible((v) => v + 24)}
              className="rounded-xl border border-slate-700 bg-[#070a11] px-5 py-2.5 text-xs font-bold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
            >
              Show {Math.min(24, pool.length - shown.length)} more of {pool.length}
            </button>
          </div>
        ) : null}
      </section>

      {/* Results */}
      <div ref={resultsRef} className={`min-w-0 scroll-mt-24 ${chosen.length >= 2 ? 'order-2' : 'order-3'}`}>
        {chosen.length < 2 ? (
          <section className="rounded-3xl border border-dashed border-slate-700 bg-[#0a0e16] p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-300">
              Select at least two tools to see the side-by-side comparison.
            </p>
            <p className="text-xs text-slate-500">
              The table compares published pricing, API access, fit and features only. No scores are invented.
            </p>
          </section>
        ) : (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b0f16] px-5 py-4">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  Comparison result: {chosen.length} tools side by side
                </h2>
                <p className="text-xs text-slate-400">
                  {chosen.map((t) => t.name).join(' · ')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyLink}
                  className="rounded-xl border border-slate-700 bg-[#070a11] px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-300"
                >
                  {copied ? 'Link copied ✓' : 'Copy share link'}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-xl border border-slate-700 bg-[#070a11] px-3.5 py-2 text-xs font-bold text-slate-400 transition hover:border-slate-500 hover:text-white"
                >
                  Start over
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                {freeCount} of {chosen.length} list a free or open-source tier
              </span>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-cyan-300">
                {apiCount} of {chosen.length} offer an API
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 text-slate-300">
                Checked against vendor pages, October 2026
              </span>
            </div>

            {/* Comparison table */}
            <p className="text-[11px] text-slate-500 sm:hidden">
              Swipe the table sideways to see all {chosen.length} tools →
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0b0f16]">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="sticky left-0 z-10 bg-[#0b0f16] p-4 text-left text-[11px] font-black uppercase tracking-wider text-slate-500 w-40">
                      Field
                    </th>
                    {chosen.map((t) => (
                      <th key={t.slug} className="min-w-[200px] p-4 text-left align-top">
                        <span className="flex items-center gap-2">
                          <ToolMark name={t.name} url={t.website_url} size={30} />
                          <span className="text-sm font-bold text-white">{t.name}</span>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="align-top">
                  <Row label="Category" tools={chosen} render={(t) => t.category || 'Not stated'} />
                  <Row label="Pricing model" tools={chosen} render={(t) => t.pricing_type || 'Not stated'} />
                  <Row
                    label="Starting price"
                    tools={chosen}
                    render={(t) => (
                      <span className={t.starting_price ? 'font-semibold text-emerald-300' : 'text-slate-400'}>
                        {priceLabel(t)}
                      </span>
                    )}
                  />
                  <Row label="API access" tools={chosen} render={(t) => apiLabel(t.api_available)} />
                  <Row label="Card required" tools={chosen} render={(t) => cardLabel(t.no_cc_required)} />
                  <Row label="Best for" tools={chosen} render={(t) => t.best_for || 'Not stated'} />
                  <Row
                    label="Rating"
                    tools={chosen}
                    render={(t) =>
                      t.rating != null
                        ? `${t.rating.toFixed(1)} / 5${t.review_count ? ` · ${t.review_count} reviews` : ''}`
                        : 'Not yet rated'
                    }
                  />
                  <Row
                    label="Key features"
                    tools={chosen}
                    render={(t) =>
                      t.features && t.features.length ? (
                        <ul className="space-y-1.5 text-[13px] leading-snug text-slate-300">
                          {t.features.slice(0, 5).map((f) => (
                            <li key={f} className="flex gap-1.5">
                              <span className="text-cyan-400">•</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        'Not stated'
                      )
                    }
                  />
                  <Row
                    label="Website"
                    tools={chosen}
                    render={(t) =>
                      t.website_url ? (
                        <a
                          href={t.website_url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="text-cyan-400 hover:underline"
                        >
                          {hostOf(t.website_url)} ↗
                        </a>
                      ) : (
                        'Not stated'
                      )
                    }
                  />
                </tbody>
              </table>
            </div>

            {/* Cards */}
            <div
              className="grid gap-4"
              style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}
            >
              {chosen.map((t) => (
                <article
                  key={t.slug}
                  className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0b0f16] p-5"
                >
                  <div className="flex items-center gap-3">
                    <ToolMark name={t.name} url={t.website_url} size={44} />
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-bold text-white">{t.name}</h3>
                      <p className="truncate text-[11px] text-slate-500">{t.category || 'Uncategorised'}</p>
                    </div>
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-400">{t.tagline}</p>
                  <dl className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2">
                      <dt className="text-slate-500">Pricing</dt>
                      <dd className="mt-0.5 font-semibold text-slate-200">{t.pricing_type || 'Not stated'}</dd>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-2">
                      <dt className="text-slate-500">From</dt>
                      <dd className="mt-0.5 font-semibold text-slate-200">{priceLabel(t)}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex items-center gap-2 pt-1">
                    <Link
                      href={`/tools/${t.slug}`}
                      className="flex-1 rounded-xl bg-cyan-500 px-3 py-2 text-center text-xs font-black text-slate-950 transition hover:bg-cyan-400"
                    >
                      Full review →
                    </Link>
                    {t.website_url ? (
                      <a
                        href={t.website_url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
                      >
                        Visit site ↗
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function Row({
  label,
  tools,
  render,
}: {
  label: string;
  tools: CompareTool[];
  render: (tool: CompareTool) => ReactNode;
}) {
  return (
    <tr className="border-b border-slate-800/70 last:border-0">
      <th
        scope="row"
        className="sticky left-0 z-10 bg-[#0b0f16] p-4 text-left text-[11px] font-black uppercase tracking-wider text-slate-500"
      >
        {label}
      </th>
      {tools.map((t) => (
        <td key={t.slug} className="p-4 text-[13px] leading-relaxed text-slate-300">
          {render(t)}
        </td>
      ))}
    </tr>
  );
}
