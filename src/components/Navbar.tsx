
import { type ChangeEvent } from 'react';
import { type ViewMode } from '../types/recipe';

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
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto max-w-5xl px-3 py-3 sm:px-6 lg:py-4">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">

          {/* Brand */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">

            {/* Logo */}
            <div
              className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--gold-color)]/40 bg-[var(--accent-soft)] shadow-sm sm:h-11 sm:w-11"
              aria-hidden="true"
            >
              <span className="text-xl sm:text-2xl">🌿</span>
              <span className="absolute bottom-0 left-0 h-1 w-full bg-[var(--gold-color)]" />
            </div>

            {/* Brand Title and Subtitle - Same Line */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">

              <h1 className="whitespace-nowrap font-serif text-base font-bold leading-none tracking-tight text-[var(--text-primary)] sm:text-lg lg:text-xl">
                <span className="text-[var(--accent-color)]">OG</span>{' '}
                Bar Guide
              </h1>

              {/* Recipes & Flashcards with Gold Dashes */}
              <div className="flex shrink-0 items-center gap-1">
                <span className="h-px w-2 bg-[var(--gold-color)] sm:w-3" />

                <p className="whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)] sm:text-[9px] sm:tracking-[0.1em] lg:text-[10px]">
                  Recipes &amp; Flashcards
                </p>

                <span className="h-px w-2 bg-[var(--gold-color)] sm:w-3" />
              </div>

            </div>
          </div>

          {/* Persistent Search Bar (Visible in Catalog View) */}
          {currentView === 'catalog' && (
            <div className="w-full sm:max-w-xs md:w-64 lg:w-72">
              <div className="relative">

                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-xs text-[var(--text-muted)]">
                  🔍
                </span>

                <input
                  type="search"
                  placeholder="Search recipes..."
                  value={searchQuery}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    onSearchChange(e.target.value)
                  }
                  aria-label="Search drink recipes"
                  className="h-10 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] py-1 pl-9 pr-8 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent-color)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-soft)] sm:h-9 sm:text-xs"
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
            </div>
          )}

          {/* Navigation and Theme */}
          <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3 lg:gap-4">

            <nav
              aria-label="Main navigation"
              className="flex min-w-0 items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1"
            >

              {/* Catalog */}
              <button
                type="button"
                onClick={() => onViewChange('catalog')}
                aria-current={currentView === 'catalog' ? 'page' : undefined}
                className={`flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-3 lg:px-4 lg:text-sm ${
                  currentView === 'catalog'
                    ? 'bg-[var(--bg-card)] text-[var(--accent-color)] shadow-sm ring-1 ring-[var(--border-color)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span aria-hidden="true">☷</span>
                Catalog
              </button>

              {/* Quiz Mode */}
              <button
                type="button"
                onClick={() => onViewChange('quiz')}
                aria-current={currentView === 'quiz' ? 'page' : undefined}
                className={`flex min-h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-3 lg:px-4 lg:text-sm ${
                  currentView === 'quiz'
                    ? 'bg-[var(--accent-color)] text-[var(--accent-contrast)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span aria-hidden="true">✦</span>
                Quiz Mode
              </button>

            </nav>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={
                isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
              }
              aria-pressed={isDarkMode}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-base shadow-sm transition hover:border-[var(--gold-color)] hover:bg-[var(--accent-soft)] active:scale-95 sm:h-10 sm:w-10 sm:text-lg"
            >
              <span aria-hidden="true">
                {isDarkMode ? '☀️' : '🌙'}
              </span>
            </button>

          </div>
        </div>
      </div>

      {/* Tuscan Gold Accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[var(--gold-color)]/50 to-transparent" />

    </header>
  );
}
