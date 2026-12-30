import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { RULES_SECTIONS } from '../data/content';
import { filterRuleSections } from '../utils/serverLogic';

export function RulesPage() {
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(
    () => filterRuleSections(RULES_SECTIONS, query),
    [query],
  );

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="animate-page-enter pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#35E6A1]">Community Charter</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Server Rules
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#9B9FB4]">
              Fair play keeps every town, market, and tournament enjoyable. All seven
              rule sections are editable in a single structured data file.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="rules-search" className="sr-only">
              Search server rules
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B9FB4]" />
              <input
                id="rules-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rules (e.g. grief, trading)"
                className="w-full rounded-xl border border-white/12 bg-[#10111B] py-2.5 pl-10 pr-10 text-sm text-white placeholder-[#70758E] focus:border-[#9565FF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#9B9FB4] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Quick jump sidebar */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Rule categories"
              className="glass-panel sticky top-24 rounded-2xl p-4"
            >
              <p className="px-2 pb-2 text-xs font-medium text-[#9B9FB4]">
                Categories ({RULES_SECTIONS.length})
              </p>
              <ul className="space-y-1">
                {RULES_SECTIONS.map((section) => {
                  const hasMatch = filteredSections.some((s) => s.id === section.id);
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => jumpToSection(section.id)}
                        disabled={!hasMatch}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                          hasMatch
                            ? 'text-[#D2D5E6] hover:bg-white/[0.06] hover:text-white'
                            : 'cursor-not-allowed text-[#9B9FB4]/40'
                        }`}
                      >
                        <span className="font-mono text-xs text-[#9565FF] tabular-nums">
                          {section.number}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Rule sections */}
          <div className="space-y-6 lg:col-span-9">
            {filteredSections.length === 0 ? (
              <div className="glass-panel rounded-2xl p-12 text-center">
                <BookOpen className="mx-auto h-8 w-8 text-[#9B9FB4]/50" strokeWidth={1.5} />
                <h2 className="mt-3 font-display text-xl font-semibold text-white">
                  No matching rules found
                </h2>
                <p className="mt-1.5 text-sm text-[#9B9FB4]">
                  No entries matched &ldquo;{query}&rdquo;. Try a broader keyword or reset
                  the search.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 rounded-lg bg-[#9565FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#824EFF]"
                >
                  Reset search
                </button>
              </div>
            ) : (
              filteredSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="glass-panel scroll-mt-24 rounded-2xl p-6 sm:p-8"
                >
                  <div className="border-b border-white/[0.08] pb-4">
                    <span className="font-mono text-xs font-medium text-[#35E6A1] tabular-nums">
                      Section {section.number}
                    </span>
                    <h2
                      id={`${section.id}-title`}
                      className="mt-1 font-display text-2xl font-bold text-white"
                    >
                      {section.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9B9FB4]">
                      {section.description}
                    </p>
                  </div>

                  <ul className="divide-y divide-white/[0.06]">
                    {section.rules.map((rule) => (
                      <li key={rule.id} className="py-5 first:pt-5 last:pb-1">
                        <h3 className="font-display text-base font-semibold text-[#F4F4F8]">
                          {rule.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#B9BDD1]">
                          {rule.summary}
                        </p>
                        <p className="mt-2 text-xs text-[#9B9FB4]">
                          Enforcement note: <span className="text-[#D2D5E6]">{rule.penaltyNote}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
