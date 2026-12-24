interface SessionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  itemLabel: string;
  currentIndex: number;
  totalItems: number;
  progress: number;
  correctCount: number;
  studiedCount: number;
}

export default function SessionHeader({
  eyebrow,
  title,
  subtitle,
  itemLabel,
  currentIndex,
  totalItems,
  progress,
  correctCount,
  studiedCount,
}: SessionHeaderProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-px w-5 bg-[var(--gold-color)]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {eyebrow}
            </p>
          </div>

          <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
            {title}
          </h2>

          <p className="mt-1 text-xs text-[var(--text-muted)]">{subtitle}</p>
        </div>

        <div className="shrink-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-right shadow-sm">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Score
          </p>

          <p className="font-mono text-sm font-bold text-[var(--accent-color)]">
            {correctCount} / {studiedCount}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            {itemLabel} {currentIndex + 1} of {totalItems}
          </span>

          <span className="text-[var(--text-muted)]">
            {Math.round(progress)}% complete
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
          <div
            className="h-full rounded-full bg-[var(--accent-color)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}