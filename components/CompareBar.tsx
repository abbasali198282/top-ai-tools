'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ToolOption {
  name: string;
  slug: string;
}

interface CompareBarProps {
  availableTools: ToolOption[];
}

export default function CompareBar({ availableTools }: CompareBarProps) {
  const router = useRouter();

  const [selectedTools, setSelectedTools] = useState<ToolOption[]>(() => {
    const defaults = ['chatgpt', 'claude', 'deepseek'];
    const matched = availableTools.filter(t => 
      defaults.some(d => t.slug.toLowerCase().includes(d) || t.name.toLowerCase().includes(d))
    );
    if (matched.length >= 2) return matched.slice(0, 3);
    return availableTools.slice(0, 3);
  });

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const removeTool = (slug: string) => {
    setSelectedTools(prev => prev.filter(t => t.slug !== slug));
  };

  const addTool = (tool: ToolOption) => {
    if (selectedTools.length >= 3) return;
    if (selectedTools.some(t => t.slug === tool.slug)) return;
    setSelectedTools(prev => [...prev, tool]);
    setIsOpen(false);
    setSearch('');
  };

  const handleLaunch = () => {
    if (selectedTools.length < 2) return;
    const slugs = selectedTools.map(t => t.slug).join(',');
    router.push('/compare?tools=' + encodeURIComponent(slugs));
  };

  const filteredOptions = availableTools.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) &&
    !selectedTools.some(s => s.slug === t.slug)
  );

  const launchBtnClass = 'px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white transition shadow-lg inline-flex items-center gap-2 ' +
    (selectedTools.length >= 2
      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-indigo-500/25 active:scale-95 cursor-pointer'
      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700');

  return (
    <div className="relative p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0b1020] via-[#0d1427] to-[#0b1020] border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)] flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-start sm:items-center gap-3 flex-1 min-w-[280px]">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-lg shrink-0 mt-1 sm:mt-0">
          ⇄
        </div>

        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-white">
              Compare Staged Tools ({selectedTools.length}/3 Selected)
            </h3>
            {selectedTools.length < 2 && (
              <span className="text-[10px] text-amber-400 font-medium">
                (Pick at least 2)
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {selectedTools.map(tool => (
              <span
                key={tool.slug}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-200 text-xs font-semibold"
              >
                <span>{tool.name}</span>
                <button
                  type="button"
                  onClick={() => removeTool(tool.slug)}
                  className="hover:text-rose-400 text-slate-400 transition"
                  title="Remove from comparison"
                >
                  ✕
                </button>
              </span>
            ))}

            {selectedTools.length < 3 && (
              <div className="relative inline-block">
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-400 text-xs font-bold transition border border-dashed border-slate-700 inline-flex items-center gap-1"
                >
                  ＋ Add Tool
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-64 bg-[#0a0f1d] border border-slate-700 rounded-xl shadow-2xl p-2 z-50 text-xs">
                    <input
                      type="text"
                      placeholder="Search AI tool..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 mb-2"
                      autoFocus
                    />
                    <div className="max-h-48 overflow-y-auto space-y-1">
                      {filteredOptions.length > 0 ? (
                        filteredOptions.slice(0, 15).map(opt => (
                          <button
                            key={opt.slug}
                            type="button"
                            onClick={() => addTool(opt)}
                            className="w-full text-left px-2.5 py-1.5 rounded-md hover:bg-indigo-600/20 text-slate-200 hover:text-white transition flex justify-between items-center"
                          >
                            <span className="truncate">{opt.name}</span>
                            <span className="text-cyan-400 text-[10px]">Add</span>
                          </button>
                        ))
                      ) : (
                        <p className="text-slate-500 px-2 py-1 text-center">No tools found</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => setSelectedTools([])}
          className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-700 transition"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={handleLaunch}
          disabled={selectedTools.length < 2}
          className={launchBtnClass}
        >
          Launch Comparison →
        </button>
      </div>
    </div>
  );
}
