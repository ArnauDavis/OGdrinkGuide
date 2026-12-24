
import { type ChangeEvent } from 'react';
import { type ViewMode } from '../types/recipe';

interface NavTab {
  id: ViewMode;
  label: string;
  icon: string;
}

const NAV_TABS: NavTab[] = [
  { id: 'catalog', label: 'Catalog', icon: '☷' },
  { id: 'batches', label: 'Batches', icon: '🫙' },
  { id: 'procedures', label: 'Procedures', icon: '📋' },
  { id: 'quiz', label: 'Quiz Mode', icon: '✦' },
];

interface NavbarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Navbar({
  currentView,
  onViewChange,
  isDarkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const showSearch = currentView === 'catalog' || currentView === 'batches';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto max-w-5xl space-y-2.5 px-3 py-3 sm:px-6 lg:py-3.5">
        {/* Row 1: Icon + OG Bar Guide + - Recipes & Flashcards - */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div
            className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--gold-color)]/40 bg-[var(--accent-soft)] shadow-sm sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            <span className="text-xl sm:text-2xl">🌿</span>
            <span className="absolute bottom-0 left-0 h-1 w-full bg-[var(--gold-color)]" />
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
            <h1 className="whitespace-nowrap font-serif text-base font-bold leading-none tracking-tight text-[var(--text-primary)] sm:text-lg lg:text-xl">
              <span className="text-[var(--accent-color)]">OG</span> Bar Guide
            </h1>

            <div className="flex shrink-0 items-center gap-1">
              <span className="h-px w-2 bg-[var(--gold-color)] sm:w-3" />
              <p className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] sm:text-[9px] sm:tracking-[0.1em] lg:text-[10px]">
                Recipes &amp; Flashcards
              </p>
              <span className="h-px w-2 bg-[var(--gold-color)] sm:w-3" />
            </div>
          </div>
        </div>

        {/* Row 2: Page Tabs + Theme Toggle */}
        <div className="flex items-center justify-between gap-2 sm:justify-start sm:gap-3">
          <nav
            aria-label="Main navigation"
            className="flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = currentView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onViewChange(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-3 lg:px-4 lg:text-sm ${
                    isActive
                      ? tab.id === 'quiz'
                        ? 'bg-[var(--accent-color)] text-[var(--accent-contrast)] shadow-sm'
                        : 'bg-[var(--bg-card)] text-[var(--accent-color)] shadow-sm ring-1 ring-[var(--border-color)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span aria-hidden="true">{tab.icon}</span>
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={
              isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={isDarkMode}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-base shadow-sm transition hover:border-[var(--gold-color)] hover:bg-[var(--accent-soft)] active:scale-95 sm:text-lg"
          >
            <span aria-hidden="true">{isDarkMode ? '☀️' : '🌙'}</span>
          </button>
        </div>

        {/* Row 3: Search Bar (Catalog & Batches Views) */}
        {showSearch && (
          <div className="relative w-full">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-xs text-[var(--text-muted)]"
              aria-hidden="true"
            >
              🔍
            </span>

            <input
              type="search"
              placeholder={
                currentView === 'batches'
                  ? 'Search batches or ingredients...'
                  : 'Search recipes...'
              }
              value={searchQuery}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onSearchChange(e.target.value)
              }
              aria-label={
                currentView === 'batches'
                  ? 'Search batch recipes'
                  : 'Search drink recipes'
              }
              className="h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] py-1 pl-9 pr-8 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent-color)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-soft)] sm:text-sm"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 flex items-center px-2.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                ✕
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tuscan Gold Accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--gold-color)]/50 to-transparent" />
    </header>
  );
}
