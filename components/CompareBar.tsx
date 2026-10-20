'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ToolItem {
  id?: string;
  name: string;
  slug?: string;
  category?: string;
  rating?: number;
}

interface CompareBarProps {
  availableTools?: ToolItem[];
}

export default function CompareBar({ availableTools: initialTools = [] }: CompareBarProps) {
  const [availableTools, setAvailableTools] = useState<ToolItem[]>(initialTools);
  const [selectedTools, setSelectedTools] = useState<ToolItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [totalCount, setTotalCount] = useState(1032);

  useEffect(() => {
    async function fetchTools() {
      if (initialTools && initialTools.length > 0) {
        // Deduplicate initial tools by base name so variants do not flood the list
        const seen = new Set<string>();
        const deduped: ToolItem[] = [];
        for (const item of initialTools) {
          const rootName = (item.name || '').split(/\s+v\d|\s+Agent|\s+API/i)[0].trim().toLowerCase();
          if (!seen.has(rootName)) {
            seen.add(rootName);
            deduped.push(item);
          }
        }
        setAvailableTools(deduped);
        return;
      }

      const { data, count } = await supabase
        .from('tools')
        .select('id, name, slug, category, rating', { count: 'exact' })
        .order('rating', { ascending: false, nullsFirst: false })
        .limit(200);

      if (count) setTotalCount(count);

      if (data) {
        const seenRoots = new Set<string>();
        const cleanList: ToolItem[] = [];

        for (const item of data) {
          const rootName = (item.name || '').split(/\s+v\d|\s+Agent|\s+API/i)[0].trim().toLowerCase();
          if (!seenRoots.has(rootName)) {
            seenRoots.add(rootName);
            cleanList.push(item);
          }
        }
        setAvailableTools(cleanList);
      }
    }

    fetchTools();
  }, [initialTools]);

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) {
      return availableTools.slice(0, 20);
    }
    const q = searchQuery.toLowerCase();
    return availableTools
      .filter((t) => t.name.toLowerCase().includes(q) || (t.category && t.category.toLowerCase().includes(q)))
      .slice(0, 20);
  }, [availableTools, searchQuery]);

  const addTool = (tool: ToolItem) => {
    if (selectedTools.length >= 3) return;
    const toolKey = tool.slug || tool.id || tool.name;
    if (!selectedTools.some((t) => (t.slug || t.id || t.name) === toolKey)) {
      setSelectedTools([...selectedTools, tool]);
    }
    setIsOpen(false);
  };

  const removeTool = (key: string) => {
    setSelectedTools(selectedTools.filter((t) => (t.slug || t.id || t.name) !== key));
  };

  const compareUrl = `/compare?tools=${selectedTools.map((t) => t.slug || t.id || t.name.toLowerCase().replace(/\s+/g, '-')).join(',')}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#07090e]/95 backdrop-blur-md border-t border-slate-800 p-4">
      <div className="max-w-[1700px] mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Selected Tools Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
            Compare ({selectedTools.length}/3):
          </span>

          {selectedTools.map((tool) => {
            const toolKey = tool.slug || tool.id || tool.name;
            return (
              <div
                key={toolKey}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-white"
              >
                <span>{tool.name}</span>
                <button
                  type="button"
                  onClick={() => removeTool(toolKey)}
                  className="text-slate-400 hover:text-rose-400 transition ml-1"
                >
                  ✕
                </button>
              </div>
            );
          })}

          {selectedTools.length < 3 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold hover:bg-cyan-500/20 transition flex items-center gap-1.5"
              >
                + Add Tool ({totalCount} Available)
              </button>

              {/* Tool Selection Dropdown Drawer */}
              {isOpen && (
                <div className="absolute bottom-10 left-0 w-80 max-h-96 bg-[#0a0e17] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col">
                  <div className="p-3 border-b border-slate-800">
                    <input
                      type="text"
                      placeholder="Type to filter directory tools..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                      autoFocus
                    />
                  </div>

                  <div className="overflow-y-auto max-h-72 divide-y divide-slate-800/50">
                    {filteredTools.length > 0 ? (
                      filteredTools.map((tool) => {
                        const toolKey = tool.slug || tool.id || tool.name;
                        const isAlreadySelected = selectedTools.some((t) => (t.slug || t.id || t.name) === toolKey);
                        return (
                          <div
                            key={toolKey}
                            className="px-4 py-2.5 flex items-center justify-between hover:bg-slate-900/60 transition"
                          >
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-white">{tool.name}</span>
                              {tool.category && (
                                <span className="text-[10px] text-slate-500">{tool.category}</span>
                              )}
                            </div>
                            <button
                              type="button"
                              disabled={isAlreadySelected}
                              onClick={() => addTool(tool)}
                              className={`text-xs font-bold px-2.5 py-1 rounded-lg transition ${
                                isAlreadySelected
                                  ? 'text-slate-600 bg-slate-900 cursor-not-allowed'
                                  : 'text-cyan-400 hover:bg-cyan-500/10'
                              }`}
                            >
                              {isAlreadySelected ? 'Added' : '+ Add'}
                            </button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-4 text-center text-xs text-slate-500">
                        No matching tools found.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Launch Comparison Action Button */}
        <div>
          {selectedTools.length >= 2 ? (
            <Link
              href={compareUrl}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition shadow-lg shadow-cyan-500/20"
            >
              Launch Comparison ({selectedTools.length}) →
            </Link>
          ) : (
            <span className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 bg-slate-900 border border-slate-800 cursor-not-allowed">
              Select at least 2 tools to compare
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
