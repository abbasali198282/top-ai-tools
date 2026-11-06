'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DONE_KEY = 'tat_review_done';
const SKIP_KEY = 'tat_review_skipped';

const GOALS = ['Find a tool', 'Compare tools', 'Read reviews', 'Read news or articles', 'Something else'];
const THREE_WAY = ['Yes', 'Partly', 'No'];

type Phase = 'form' | 'sending' | 'done' | 'error';

interface Answers {
  goal: string;
  ease: number;
  navigation: string;
  speed: string;
  clarity: number;
  device: string;
  problems: string;
  liked: string;
  improve: string;
  recommend: number | null;
  name: string;
}

const EMPTY_ANSWERS: Answers = {
  goal: '',
  ease: 0,
  navigation: '',
  speed: '',
  clarity: 0,
  device: '',
  problems: '',
  liked: '',
  improve: '',
  recommend: null,
  name: '',
};

function suppressed(): boolean {
  try {
    return sessionStorage.getItem(DONE_KEY) === '1' || sessionStorage.getItem(SKIP_KEY) === '1';
  } catch {
    return false;
  }
}

function QuestionLabel({ n, children, optional }: { n: number; children: React.ReactNode; optional?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-sm font-semibold text-slate-100">
        <span className="text-cyan-400 font-mono text-xs mr-2">{String(n).padStart(2, '0')}</span>
        {children}
      </p>
      {optional && <span className="text-[10px] uppercase tracking-wider text-slate-500 shrink-0">Optional</span>}
    </div>
  );
}

function Pills({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (next: string) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              active
                ? 'bg-cyan-400 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-400/20'
                : 'bg-[#07090e] text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Scale({
  min,
  max,
  value,
  onChange,
  endLabels,
  label,
}: {
  min: number;
  max: number;
  value: number;
  onChange: (next: number) => void;
  endLabels: [string, string];
  label: string;
}) {
  const numbers = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  return (
    <div role="group" aria-label={label} className="space-y-1.5">
      <div className="flex flex-wrap gap-1.5">
        {numbers.map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-pressed={active}
              className={`w-9 h-9 rounded-lg text-xs font-black border transition ${
                active
                  ? 'bg-indigo-500 text-white border-indigo-400'
                  : 'bg-[#07090e] text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] text-slate-500">
        <span>{endLabels[0]}</span>
        <span>{endLabels[1]}</span>
      </div>
    </div>
  );
}

export default function ExitReviewGuard() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>('form');
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const allowedRef = useRef(false);
  const armedRef = useRef(false);
  const unloadPendingRef = useRef(0);
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const update = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const dismissForSession = useCallback(() => {
    allowedRef.current = true;
    try {
      sessionStorage.setItem(SKIP_KEY, '1');
    } catch {}
    setOpen(false);
  }, []);

  // Exit + Back interception.
  useEffect(() => {
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      if (suppressed()) return;
      unloadPendingRef.current = Date.now();
      event.preventDefault();
      event.returnValue = '';
      // The native dialog blocks timers while it is open. If the page is still
      // alive shortly after it closes, the visitor chose to stay: show the form.
      window.setTimeout(() => {
        if (document.visibilityState === 'visible' && !suppressed()) {
          setPhase('form');
          setOpen(true);
        }
      }, 600);
    };

    const maybeOpenAfterCancel = () => {
      if (!unloadPendingRef.current) return;
      const elapsed = Date.now() - unloadPendingRef.current;
      unloadPendingRef.current = 0;
      if (elapsed < 10000 && !suppressed()) {
        setPhase('form');
        setOpen(true);
      }
    };

    const onPopState = () => {
      if (!armedRef.current) return;
      if (allowedRef.current || suppressed()) {
        armedRef.current = false;
        return;
      }
      setPhase('form');
      setOpen(true);
      try {
        window.history.pushState({ tatReviewGuard: true }, '');
      } catch {}
    };

    const onOpenRequest = () => {
      setPhase('form');
      setOpen(true);
    };

    const timer = window.setTimeout(() => {
      if (suppressed()) return;
      try {
        window.history.pushState({ tatReviewGuard: true }, '');
        armedRef.current = true;
      } catch {}
    }, 10000);

    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('focus', maybeOpenAfterCancel);
    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', maybeOpenAfterCancel);
    window.addEventListener('tat:open-review', onOpenRequest as EventListener);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('focus', maybeOpenAfterCancel);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', maybeOpenAfterCancel);
      window.removeEventListener('tat:open-review', onOpenRequest as EventListener);
    };
  }, []);

  // Exit intent: the tab's X lives above the viewport, so a cursor leaving
  // through the top edge is the closest detectable signal that a visitor is
  // about to close the tab. Open the review page at that moment.
  useEffect(() => {
    let armed = false;
    let fired = false;

    const arm = window.setTimeout(() => {
      if (!suppressed()) armed = true;
    }, 1500);

    const onMouseOut = (event: MouseEvent) => {
      if (!armed || fired) return;
      if (event.clientY > 12) return;
      if (event.relatedTarget !== null) return;
      if (suppressed() || openRef.current || allowedRef.current) return;
      fired = true;
      setPhase('form');
      setOpen(true);
    };

    document.addEventListener('mouseout', onMouseOut);

    return () => {
      window.clearTimeout(arm);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  // Lock background scroll and support Escape while the review page is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissForSession();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, dismissForSession]);

  const complete =
    answers.goal !== '' &&
    answers.ease > 0 &&
    answers.navigation !== '' &&
    answers.speed !== '' &&
    answers.clarity > 0 &&
    answers.device !== '' &&
    answers.recommend !== null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!complete) return;

    setPhase('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...answers,
          website: honeypot,
          page_path: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setErrorMessage(payload.error || 'Could not publish your review. Please try again.');
        setPhase('error');
        return;
      }

      try {
        sessionStorage.setItem(DONE_KEY, '1');
      } catch {}

      setPhase('done');

      // Browsers only allow a script to close windows it opened. Try, then
      // fall back to the thank-you screen with a manual close hint.
      window.setTimeout(() => {
        window.close();
      }, 400);
    } catch {
      setErrorMessage('Network error. Please try again.');
      setPhase('error');
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-black/80 backdrop-blur-sm">
      <div className="flex min-h-full items-start justify-center p-3 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-review-title"
          className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-[#0b0f19] p-5 sm:p-8 shadow-2xl shadow-black/60"
        >
          {phase === 'done' ? (
            <div className="space-y-5 text-center py-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-2xl text-emerald-400">
                ✓
              </div>
              <div className="space-y-2">
                <h2 id="exit-review-title" className="text-2xl font-black text-white tracking-tight">
                  Thank you — your review is live
                </h2>
                <p className="text-sm text-slate-400">
                  It has been published on the User Reviews page automatically.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="/reviews"
                  className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-sm font-bold transition"
                >
                  See User Reviews →
                </a>
                <button
                  type="button"
                  onClick={() => window.close()}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-bold transition"
                >
                  Close this tab
                </button>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed max-w-md mx-auto">
                Your browser may block the page from closing a tab it did not open. If this tab is
                still visible, use the close button above or your browser&apos;s X.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-7">
              <header className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-cyan-300">
                    Before you go
                  </span>
                  <button
                    type="button"
                    onClick={dismissForSession}
                    aria-label="Close review form"
                    className="text-slate-500 hover:text-slate-300 text-lg leading-none"
                  >
                    ✕
                  </button>
                </div>
                <h2 id="exit-review-title" className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  How was Top AI Tools?
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Ten quick questions. Your answers publish instantly on the public User Reviews
                  page — no account needed.
                </p>
              </header>

              <div className="space-y-6">
                <div className="space-y-2">
                  <QuestionLabel n={1}>What were you trying to do on our website?</QuestionLabel>
                  <Pills options={GOALS} value={answers.goal} onChange={(v) => update('goal', v)} label="What were you trying to do" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={2}>How easy was it to find what you were looking for?</QuestionLabel>
                  <Scale min={1} max={5} value={answers.ease} onChange={(v) => update('ease', v)} endLabels={['Very hard', 'Very easy']} label="How easy was it to find what you were looking for" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={3}>Was the website easy to navigate?</QuestionLabel>
                  <Pills options={THREE_WAY} value={answers.navigation} onChange={(v) => update('navigation', v)} label="Was the website easy to navigate" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={4}>Did the pages load quickly?</QuestionLabel>
                  <Pills options={THREE_WAY} value={answers.speed} onChange={(v) => update('speed', v)} label="Did the pages load quickly" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={5}>Was the information clear and useful?</QuestionLabel>
                  <Scale min={1} max={5} value={answers.clarity} onChange={(v) => update('clarity', v)} endLabels={['Not clear', 'Very clear']} label="Was the information clear and useful" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={6}>Did the website work well on your device?</QuestionLabel>
                  <Pills options={THREE_WAY} value={answers.device} onChange={(v) => update('device', v)} label="Did the website work well on your device" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={7} optional>Did you encounter any problems or errors?</QuestionLabel>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={answers.problems}
                    onChange={(e) => update('problems', e.target.value)}
                    placeholder="Broken links, slow pages, confusing labels..."
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={8} optional>What did you like most about the website?</QuestionLabel>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={answers.liked}
                    onChange={(e) => update('liked', e.target.value)}
                    placeholder="Sourced pricing, comparisons, news coverage..."
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={9} optional>What would you change or improve?</QuestionLabel>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={answers.improve}
                    onChange={(e) => update('improve', e.target.value)}
                    placeholder="Your suggestions, in your own words"
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={10}>How likely are you to recommend our website to someone else?</QuestionLabel>
                  <Scale min={0} max={10} value={answers.recommend ?? -1} onChange={(v) => update('recommend', v)} endLabels={['Not at all likely', 'Extremely likely']} label="How likely are you to recommend our website" />
                </div>

                <div className="space-y-2">
                  <QuestionLabel n={11} optional>Your name</QuestionLabel>
                  <input
                    type="text"
                    maxLength={60}
                    value={answers.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Leave empty to publish as Anonymous"
                    className="w-full bg-[#07090e] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
              </div>

              {errorMessage && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-3 border-t border-slate-800 pt-5">
                <button
                  type="submit"
                  disabled={!complete || phase === 'sending'}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-sm font-black transition"
                >
                  {phase === 'sending' ? 'Publishing…' : 'OK — publish my review'}
                </button>
                <button
                  type="button"
                  onClick={dismissForSession}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-300 transition"
                >
                  No thanks
                </button>
                <span className="sm:ml-auto text-[10px] text-slate-600">
                  Reviews are public. Please don&apos;t include personal details.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
