import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import rawCases from '../data/ld_ai_cases.json';
import { AITypeName, CategoryName, DeploymentCase } from './types';
import { AI_TYPES, AI_TYPE_SHAPES, CATEGORIES, CATEGORY_STYLES } from './theme';
import { ElementCard } from './components/ElementCard';
import { DetailModal } from './components/DetailModal';

const CASES: DeploymentCase[] = rawCases as DeploymentCase[];

export const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'All'>('All');
  const [selectedAIType, setSelectedAIType] = useState<AITypeName | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCase, setActiveCase] = useState<DeploymentCase | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilters =
    selectedCategory !== 'All' || selectedAIType !== 'All' || normalizedQuery.length > 0;

  const matchesFilter = (item: DeploymentCase): boolean => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (selectedAIType !== 'All' && item.ai_type !== selectedAIType) return false;
    if (normalizedQuery) {
      const haystack = [
        item.company,
        item.title,
        item.symbol,
        String(item.number),
        item.category,
        item.ai_type,
        item.use_case,
        item.impact_metric,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  };

  const filteredCases = useMemo(
    () => CASES.filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedCategory, selectedAIType, normalizedQuery]
  );

  const matchingIds = useMemo(
    () => new Set(filteredCases.map((c) => c.number)),
    [filteredCases]
  );

  const casesByCategory = useMemo(() => {
    const map: Record<CategoryName, DeploymentCase[]> = {
      'Agentic Workflows': [],
      'Voice & Roleplay': [],
      'Coaching & Skills': [],
      'Assessment & QA': [],
      'GenAI Video & Animation': [],
      'GenAI Visuals & Audio': [],
    };
    for (const c of CASES) {
      map[c.category].push(c);
    }
    return map;
  }, []);

  const aiTypeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of CASES) {
      counts[c.ai_type] = (counts[c.ai_type] ?? 0) + 1;
    }
    return counts;
  }, []);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedAIType('All');
    setSearchQuery('');
  };

  const navList = activeCase && matchingIds.has(activeCase.number) ? filteredCases : CASES;
  const activeIndex = activeCase
    ? navList.findIndex((c) => c.number === activeCase.number)
    : -1;

  return (
    <div className="min-h-screen bg-[#E5E7EB] text-neutral-950">
      <div className="mx-auto max-w-[1480px] px-4 py-8 sm:px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <header className="pb-6">
          <h1 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-5xl">
            The Periodic Table of{' '}
            <span className="text-[#EA580C]">AI in L&amp;D</span>
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            {CASES.length} things companies are doing with AI across Learning &amp; Development.
            Select any tile for the story and its source.
          </p>
          <p className="mt-2 text-xs font-medium text-neutral-600">
            By <span className="font-semibold text-neutral-950">Thaneesh Varma</span>
            <span className="mx-1.5 text-neutral-400">&middot;</span>
            <a
              href="https://www.linkedin.com/in/thaneeshvarma/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#EA580C] underline decoration-[#EA580C]/50 underline-offset-2 transition hover:text-neutral-950 hover:decoration-neutral-950"
            >
              LinkedIn
            </a>
          </p>
        </header>

        {/* Compact Filter & Search Strip */}
        <section
          aria-label="Filters"
          className="flex flex-wrap items-center justify-between gap-3 border-y border-neutral-300/90 py-3.5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono-code text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              AI Type
            </span>
            {AI_TYPES.map((aiType) => {
              const isActive = selectedAIType === aiType;
              return (
                <button
                  key={aiType}
                  type="button"
                  onClick={() =>
                    setSelectedAIType((prev) => (prev === aiType ? 'All' : aiType))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    isActive
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-300 bg-white text-neutral-800 hover:border-neutral-900'
                  }`}
                >
                  <span className="text-[9px] opacity-80">{AI_TYPE_SHAPES[aiType]}</span>
                  <span>{aiType}</span>
                  <span
                    className={`font-mono-code text-[10px] ${
                      isActive ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    {aiTypeCounts[aiType] ?? 0}
                  </span>
                </button>
              );
            })}

            {/* Inline Search */}
            <div className="relative ml-0 sm:ml-1 w-full sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search uses or companies"
                aria-label="Search uses or companies"
                className="w-full rounded-full border border-neutral-300 bg-white py-1 pl-8 pr-7 text-xs text-neutral-950 placeholder-neutral-400 transition focus:border-neutral-950 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-neutral-400 hover:text-neutral-900 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-medium text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="font-mono-code text-xs text-neutral-600">
            {hasActiveFilters
              ? `Showing ${filteredCases.length} of ${CASES.length} uses`
              : `Showing all ${CASES.length} uses`}
          </div>
        </section>

        {/* Main Periodic Table Sheet — Crisp White Surface Standing Out Against Grey Canvas */}
        <main className="mt-6 rounded-2xl border border-neutral-300/80 bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-7">
          {filteredCases.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-16 text-center">
              <p className="text-sm font-semibold text-neutral-900">
                No matching deployments found.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 rounded-full bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {CATEGORIES.map((category) => {
                const items = casesByCategory[category];
                const style = CATEGORY_STYLES[category];
                const isSelected = selectedCategory === category;
                const matchingInCategory = items.filter((i) =>
                  matchingIds.has(i.number)
                ).length;

                return (
                  <section key={category} className="flex flex-col">
                    {/* Column Category Header (clickable filter) */}
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedCategory((prev) =>
                          prev === category ? 'All' : category
                        )
                      }
                      className={`group mb-3 text-left cursor-pointer transition ${
                        selectedCategory !== 'All' && !isSelected
                          ? 'opacity-40 hover:opacity-100'
                          : 'opacity-100'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-xs font-bold leading-snug text-neutral-950 group-hover:underline">
                          {category}
                        </h2>
                        <span className="font-mono-code text-[11px] font-semibold text-neutral-500">
                          {hasActiveFilters ? `${matchingInCategory}/${items.length}` : items.length}
                        </span>
                      </div>
                      <div
                        className={`mt-1.5 h-[3px] w-full rounded-full ${style.headerRule}`}
                      />
                    </button>

                    {/* 2-Column Element Stack */}
                    <div className="grid grid-cols-2 gap-1.5">
                      {items.map((item) => (
                        <ElementCard
                          key={item.number}
                          item={item}
                          dimmed={hasActiveFilters && !matchingIds.has(item.number)}
                          onSelect={setActiveCase}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </main>

        {/* Minimal Footer */}
        <footer className="mt-5 flex flex-col items-center justify-between gap-2 px-1 text-xs text-neutral-500 sm:flex-row">
          <p>
            By <span className="font-medium text-neutral-700">Thaneesh Varma</span> &middot;{' '}
            <a
              href="https://www.linkedin.com/in/thaneeshvarma/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-neutral-950"
            >
              linkedin.com/in/thaneeshvarma
            </a>
          </p>
          <p>Click any tile for details &middot; Arrow keys to browse &middot; Esc to close</p>
        </footer>
      </div>

      <DetailModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
        onPrev={() => {
          if (activeIndex > 0) setActiveCase(navList[activeIndex - 1]);
        }}
        onNext={() => {
          if (activeIndex >= 0 && activeIndex < navList.length - 1) {
            setActiveCase(navList[activeIndex + 1]);
          }
        }}
        hasPrev={activeIndex > 0}
        hasNext={activeIndex >= 0 && activeIndex < navList.length - 1}
        currentIndex={activeIndex}
        totalFiltered={navList.length}
      />
    </div>
  );
};

export default App;
