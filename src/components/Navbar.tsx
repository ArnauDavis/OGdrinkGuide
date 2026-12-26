import { forwardRef, type ChangeEvent } from 'react';
import { type ViewMode } from '../types/recipe';

interface NavTab {
  id: ViewMode;
  label: string;
  icon: string;
}

const NAV_TABS: NavTab[] = [
  { id: 'catalog', label: 'Catalog', icon: 'book-open' },
  { id: 'batches', label: 'Batches', icon: 'beaker' },
  { id: 'procedures', label: 'Procedures', icon: 'clipboard-list' },
  { id: 'quiz', label: 'Quiz Mode', icon: 'graduation-cap' },
];

interface NavbarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bottomOffset: number;
}

const Navbar = forwardRef<HTMLElement, NavbarProps>(
  function Navbar(
    {
      currentView,
      onViewChange,
      isDarkMode,
      onToggleDarkMode,
      searchQuery,
      onSearchChange,
      bottomOffset,
    },
    ref
  ) {
    const showSearch =
      currentView === 'catalog' || currentView === 'batches';

    return (
      <header
        ref={ref}
        style={{ bottom: `${bottomOffset}px` }}
        className="fixed inset-x-0 z-50 w-full border-t border-[var(--border-color)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xl transition-colors duration-200"
      >
        <div
          className="flex w-full flex-col gap-2.5 px-3 py-2.5 sm:px-6 sm:py-3"
          style={{
            paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))',
          }}
        >
          {/* Row 1: Dedicated Search */}
          {showSearch && (
            <div className="relative w-full">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm text-[var(--text-muted)]"
                aria-hidden="true"
              >
                🔍
              </span>

              <input
                type="search"
                placeholder={
                  currentView === 'batches'
                    ? 'Search batches or ingredients...'
                    : 'Search recipes or ingredients...'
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
                className="h-[52px] w-full touch-manipulation rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] py-2 pl-11 pr-12 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent-color)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute inset-y-0 right-0 flex min-h-12 min-w-12 touch-manipulation items-center justify-center rounded-r-xl text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                >
                  ✕
                </button>
              )}
            </div>
          )}

          {/* Row 2: Branding + Navigation + Theme Toggle */}
          <div className="flex min-w-0 items-center justify-between gap-2">

            {/* Branding */}
            <div className="flex min-w-0 shrink items-center gap-2">
              <div
                className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[var(--gold-color)]/40 bg-[var(--accent-soft)] shadow-sm"
                aria-hidden="true"
              >
                <span className="text-lg">🌿</span>
                <span className="absolute bottom-0 left-0 h-1 w-full bg-[var(--gold-color)]" />
              </div>

              <div className="min-w-0">
                <h1 className="whitespace-nowrap font-serif text-sm font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-base">
                  <span className="text-[var(--accent-color)]">OG</span>{' '}
                  Bar Guide
                </h1>

                <p className="whitespace-nowrap text-[8px] font-semibold tracking-wide text-[var(--text-muted)] sm:text-[9px]">
                  Service Made Simple
                </p>
              </div>
            </div>

            {/* Navigation + Theme Toggle */}
            <div className="flex shrink-0 items-center gap-0.5">
              <nav
                aria-label="Main navigation"
                className="flex items-center gap-0.5"
              >
                {NAV_TABS.map((tab) => {
                  const isActive = currentView === tab.id;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onViewChange(tab.id)}
                      aria-label={tab.label}
                      aria-current={isActive ? 'page' : undefined}
                      title={tab.label}
                      className={`
                        flex h-10 w-9 touch-manipulation items-center
                        justify-center rounded-lg border
                        transition-all duration-200
                        active:scale-95
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[var(--accent-color)]
                        sm:h-11 sm:w-10
                        ${
                          isActive
                            ? 'border-[var(--gold-color)]/50 bg-[var(--accent-soft)] text-[var(--accent-color)] shadow-sm'
                            : 'border-transparent text-[var(--text-muted)] hover:border-[var(--border-color)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                        }
                      `}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {tab.icon === 'book-open' && (
                          <>
                            <path d="M12 7v14" />
                            <path d="M3 18V5a1 1 0 0 1 1-1h3a5 5 0 0 1 5 5 5 5 0 0 1 5-5h3a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z" />
                          </>
                        )}

                        {tab.icon === 'beaker' && (
                          <>
                            <path d="M9 3h6" />
                            <path d="M10 3v7.5L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 10.5V3" />
                            <path d="M8 16h8" />
                            <path d="M9 13h6" />
                          </>
                        )}

                        {tab.icon === 'clipboard-list' && (
                          <>
                            <rect x="5" y="4" width="14" height="17" rx="2" />
                            <path d="M9 4.5V3h6v1.5" />
                            <path d="M9 10h6" />
                            <path d="M9 14h6" />
                            <path d="M9 18h6" />
                            <path d="m7 10 0 0" />
                            <path d="m7 14 0 0" />
                          </>
                        )}

                        {tab.icon === 'graduation-cap' && (
                          <>
                            <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                            <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
                            <path d="M22 10v6" />
                          </>
                        )}
                      </svg>
                    </button>
                  );
                })}
              </nav>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={onToggleDarkMode}
                aria-label={
                  isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
                }
                aria-pressed={isDarkMode}
                title={
                  isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
                }
                className="flex h-10 w-9 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] text-base shadow-sm transition hover:border-[var(--gold-color)] hover:bg-[var(--accent-soft)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] sm:h-11 sm:w-10"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {isDarkMode ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2" />
                      <path d="M12 20v2" />
                      <path d="m4.93 4.93 1.42 1.42" />
                      <path d="m17.65 17.65 1.42 1.42" />
                      <path d="M2 12h2" />
                      <path d="M20 12h2" />
                      <path d="m6.35 17.65-1.42 1.42" />
                      <path d="m19.07 4.93-1.42 1.42" />
                    </>
                  ) : (
                    <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401" />
                  )}
                </svg>
              </button>
            </div>
          </div>


        </div>

        {/* Tuscan Gold Accent */}
        <div className="h-px bg-gradient-to-r from-transparent via-[var(--gold-color)]/50 to-transparent" />
      </header>
    );
  }
);

export default Navbar;
