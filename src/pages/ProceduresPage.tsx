import { useState } from 'react';
import proceduresData from '../data/procedures';
import type { DayOfWeek } from '../types/recipe';

const DAYS_OF_WEEK: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

function getDefaultDay(): DayOfWeek {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return DAYS_OF_WEEK.includes(today as DayOfWeek)
    ? (today as DayOfWeek)
    : 'Monday';
}

export default function ProceduresPage() {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(getDefaultDay);

  const plan =
    proceduresData.find((entry) => entry.day === selectedDay) ??
    proceduresData[0];

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 pb-10 pt-4">
      {/* Monday - Sunday Day Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
        {DAYS_OF_WEEK.map((day) => {
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                isSelected
                  ? 'bg-[var(--accent-color)] text-[var(--accent-contrast)] shadow-xs'
                  : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--gold-color)] hover:text-[var(--text-primary)]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Selected Day Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3">
        <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
          {plan.day} Procedures
        </h2>
        <span className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Weekly Prep Schedule
        </span>
      </div>

      <div
        role="status"
        className="flex items-start gap-2.5 rounded-xl border border-[var(--gold-color)]/45 bg-[var(--gold-soft)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] shadow-2xs"
      >
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-sm">
          ⚠️
        </span>
        <p className="leading-relaxed">
          <span className="font-serif font-bold">Under Development:</span>{' '}
          Weekly procedures and prep quantities are still being verified and are
          not yet accurate. Confirm current shift prep needs and side work with
          bar book.
        </p>
      </div>

      <div className="space-y-3">
        {/* Pre-Mixes to Make */}
        <section className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50">
          <div className="border-b border-[var(--border-color)] px-4 py-3">
            <h3 className="font-serif text-base font-bold text-[var(--text-primary)]">
              Pre-Mixes to Make
            </h3>
          </div>

          <ul className="space-y-1 bg-[var(--bg-secondary)]/50 px-4 py-3 text-xs">
            {plan.premixes.map((item, idx) => (
              <li
                key={`${plan.day}-premix-${idx}`}
                className="flex items-center justify-between gap-3 border-b border-[var(--border-color)]/60 py-1.5 last:border-b-0"
              >
                <div>
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.name}
                  </span>
                  {item.notes && (
                    <span className="ml-2 text-[var(--text-muted)]">
                      • {item.notes}
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono font-semibold text-[var(--accent-color)]">
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Fruit to Cut */}
        <section className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50">
          <div className="border-b border-[var(--border-color)] px-4 py-3">
            <h3 className="font-serif text-base font-bold text-[var(--text-primary)]">
              Fruit to Cut
            </h3>
          </div>

          <ul className="space-y-1 bg-[var(--bg-secondary)]/50 px-4 py-3 text-xs">
            {plan.fruitToCut.map((item, idx) => (
              <li
                key={`${plan.day}-fruit-${idx}`}
                className="flex items-center justify-between gap-3 border-b border-[var(--border-color)]/60 py-1.5 last:border-b-0"
              >
                <div>
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.fruit}
                  </span>
                  {item.cutStyle && (
                    <span className="ml-2 text-[var(--text-muted)]">
                      ({item.cutStyle})
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono font-semibold text-[var(--accent-color)]">
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Frozen Mix Cases to Pull */}
        <section className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50">
          <div className="border-b border-[var(--border-color)] px-4 py-3">
            <h3 className="font-serif text-base font-bold text-[var(--text-primary)]">
              Frozen Mix Cases to Pull
            </h3>
          </div>

          <ul className="space-y-1 bg-[var(--bg-secondary)]/50 px-4 py-3 text-xs">
            {plan.frozenCasesToPull.map((item, idx) => (
              <li
                key={`${plan.day}-frozen-${idx}`}
                className="flex items-center justify-between gap-3 border-b border-[var(--border-color)]/60 py-1.5 last:border-b-0"
              >
                <div>
                  <span className="font-medium text-[var(--text-primary)]">
                    {item.mixName}
                  </span>
                  {item.notes && (
                    <span className="ml-2 text-[var(--text-muted)]">
                      • {item.notes}
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono font-semibold text-[var(--accent-color)]">
                  {item.cases}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* AM vs. PM Side Work */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <section className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] px-4 py-3">
              <h3 className="font-serif text-base font-bold text-[var(--text-primary)]">
                AM Side Work
              </h3>
              <span className="rounded border border-[var(--gold-color)]/40 bg-[var(--gold-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Opening
              </span>
            </div>

            <ul className="space-y-1.5 bg-[var(--bg-secondary)]/50 px-4 py-3 text-xs">
              {plan.sideWork.am.map((task, idx) => (
                <li
                  key={`${plan.day}-am-${idx}`}
                  className="flex items-start gap-2 border-b border-[var(--border-color)]/60 py-1 last:border-b-0"
                >
                  <span className="font-bold text-[var(--accent-color)]">
                    •
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {task}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] px-4 py-3">
              <h3 className="font-serif text-base font-bold text-[var(--text-primary)]">
                PM Side Work
              </h3>
              <span className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Closing
              </span>
            </div>

            <ul className="space-y-1.5 bg-[var(--bg-secondary)]/50 px-4 py-3 text-xs">
              {plan.sideWork.pm.map((task, idx) => (
                <li
                  key={`${plan.day}-pm-${idx}`}
                  className="flex items-start gap-2 border-b border-[var(--border-color)]/60 py-1 last:border-b-0"
                >
                  <span className="font-bold text-[var(--accent-color)]">
                    •
                  </span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {task}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}