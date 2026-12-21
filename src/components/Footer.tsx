
const WEBSITE_URL = 'https://arnaudavis.com/';
const LINKEDIN_URL = 'https://www.linkedin.com/in/arnaudavis';

export default function Footer() {
  return (
    <footer className="
      border-t border-[var(--border-color)]
      bg-[var(--bg-card)]
    ">
      <div className="
        mx-auto w-full max-w-5xl
        px-5 py-7
        sm:px-8 sm:py-9
        lg:px-10
      ">

        {/* App identity */}
        <div className="mb-5 flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">🍸</span>
          <span className="
            font-serif text-sm font-bold tracking-wide
            text-[var(--text-primary)]
          ">
            Behind the Bar
          </span>
        </div>

        {/* Purpose */}
        <div className="mb-6 max-w-2xl">
          <h2 className="
            mb-2 font-serif text-xl font-bold
            leading-tight text-[var(--text-primary)]
            sm:text-2xl
          ">
            Built for the people behind the bar.
          </h2>

          <p className="
            text-[13px] leading-relaxed
            text-[var(--text-muted)] sm:text-sm
          ">
            A little less searching. A little more serving.
            Built to make bartender onboarding easier, keep
            recipes accessible during the rush, and give
            bartenders a better way to practice and memorize
            their drinks.
          </p>
        </div>

        {/* Social links */}
        <div className="
          mb-6 grid grid-cols-2 gap-2.5
          sm:mb-7 sm:max-w-md sm:gap-3
        ">

          <a
            href={WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Arnau's website, opens in a new tab"
            className="footer-link"
          >
            <span className="
              flex h-8 w-8 shrink-0 items-center
              justify-center rounded-lg
              bg-[var(--accent-soft)]
              text-[var(--accent-color)]
            ">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15 15 0 0 1 0 20" />
                <path d="M12 2a15 15 0 0 0 0 20" />
              </svg>
            </span>

            <span className="min-w-0 flex-1">
              <span className="
                block truncate text-xs font-bold
                text-[var(--text-primary)]
              ">
                Website
              </span>
              <span className="
                block truncate text-[10px]
                text-[var(--text-muted)]
              ">
                Explore my work
              </span>
            </span>

            <span className="text-xs text-[var(--text-muted)]">
              ↗
            </span>
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Arnau's LinkedIn, opens in a new tab"
            className="footer-link"
          >
            <span className="
              flex h-8 w-8 shrink-0 items-center
              justify-center rounded-lg
              bg-[var(--accent-soft)]
              text-[var(--accent-color)]
            ">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </span>

            <span className="min-w-0 flex-1">
              <span className="
                block truncate text-xs font-bold
                text-[var(--text-primary)]
              ">
                LinkedIn
              </span>
              <span className="
                block truncate text-[10px]
                text-[var(--text-muted)]
              ">
                Let's connect
              </span>
            </span>

            <span className="text-xs text-[var(--text-muted)]">
              ↗
            </span>
          </a>
        </div>

        {/* Creator signature and copyright */}
        <div className="
          flex items-center justify-between gap-3
          border-t border-[var(--border-color)]
          pt-4
        ">
          <div className="min-w-0">
            <p className="
              mb-0.5 text-[10px]
              text-[var(--text-muted)]
            ">
              Thoughtfully built by
            </p>

            <div className="flex items-center gap-1.5">
              <span className="
                creator-signature font-serif text-xl
                font-bold tracking-wide
              ">
                Arnau
              </span>

              <span className="
                text-xs text-[var(--text-muted)]
              ">
                · Trey
              </span>

              <span
                className="creator-sparkle"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          </div>

          <p className="
            shrink-0 text-[10px]
            text-[var(--text-muted)]
          ">
            © {new Date().getFullYear()} OG Bar Guide
          </p>
        </div>

      </div>
    </footer>
  );
}
