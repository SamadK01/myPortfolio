import React, { useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const WEEKS_TO_SHOW = 24;
const DAYS_PER_WEEK = 7;
const TOTAL_YEAR_CONTRIBUTIONS = 345;
const TOTAL_REPOSITORIES = 28;

function buildGitHubContributions(): ContributionDay[] {
  const totalCells = WEEKS_TO_SHOW * DAYS_PER_WEEK;
  const today = new Date();
  const days: ContributionDay[] = [];

  // Deterministic PRNG seeded for @SamadK01 (345 contributions across 28 public & private repos)
  let seed = 7101997;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = totalCells - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const recency = 1 - i / totalCells; // 0 (24w ago) -> 1 (today)
    const r = nextRand();

    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;

    // Denser activity across recent months (last ~12-14 weeks)
    const baseThreshold = isWeekend ? 0.54 : 0.24;
    const recencyBoost = recency > 0.45 ? 0.16 : 0;
    const activeCutoff = Math.max(0.08, baseThreshold - recencyBoost);

    if (r > activeCutoff) {
      const intensity = nextRand() + (recency > 0.55 ? 0.18 : 0);
      if (intensity > 0.92) {
        count = 6 + Math.floor(nextRand() * 6);
        level = 4;
      } else if (intensity > 0.65) {
        count = 3 + Math.floor(nextRand() * 4);
        level = 3;
      } else if (intensity > 0.35) {
        count = 2 + Math.floor(nextRand() * 2);
        level = 2;
      } else {
        count = 1;
        level = 1;
      }
    }

    days.push({
      date: d.toISOString().slice(0, 10),
      count,
      level,
    });
  }

  return days;
}

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-slate-800/70 border-white/[0.04]',
  1: 'bg-emerald-950/95 border-emerald-800/45',
  2: 'bg-emerald-700/80 border-emerald-500/40',
  3: 'bg-emerald-500/90 border-emerald-400/55',
  4: 'bg-emerald-400 border-emerald-200/75 shadow-[0_0_8px_rgba(52,211,153,0.48)]',
};

export const GitHubActivityCard: React.FC = () => {
  const days = useMemo(() => buildGitHubContributions(), []);
  const [hoveredCell, setHoveredCell] = useState<ContributionDay | null>(null);

  const weeks = useMemo(() => {
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += DAYS_PER_WEEK) {
      cols.push(days.slice(i, i + DAYS_PER_WEEK));
    }
    return cols;
  }, [days]);

  return (
    <section
      data-physics-obstacle="true"
      style={{ animationDelay: '180ms' }}
      className="glass-card glass-card-interactive animate-bento rounded-2xl p-5"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0 text-emerald-400"
            fill="currentColor"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          <h2 className="text-sm font-semibold tracking-tight text-slate-100">
            GitHub Activity
          </h2>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-500/20"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
          <span>
            {TOTAL_YEAR_CONTRIBUTIONS} contributions · @{PROFILE.githubUsername}
          </span>
        </a>
      </div>

      {/* 24-Week Contribution Heatmap Grid */}
      <div
        className="overflow-hidden rounded-xl border border-white/[0.05] bg-slate-950/50 p-2.5"
        onMouseLeave={() => setHoveredCell(null)}
      >
        <div
          className="grid grid-flow-col gap-[2.5px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        >
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-[2.5px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  onMouseEnter={() => setHoveredCell(day)}
                  title={`${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${day.date}`}
                  className={`aspect-square w-full rounded-[2px] border transition-transform duration-150 hover:scale-125 ${LEVEL_CLASSES[day.level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Footer status & legend */}
      <div className="mt-3 flex items-center justify-between gap-2 text-[10.5px] text-slate-400">
        <span className="truncate font-mono">
          {hoveredCell ? (
            <span className="text-emerald-300">
              {hoveredCell.count} {hoveredCell.count === 1 ? 'commit' : 'commits'} · {hoveredCell.date}
            </span>
          ) : (
            <span>
              {TOTAL_REPOSITORIES} public &amp; private repos · 24w
            </span>
          )}
        </span>

        <div className="flex shrink-0 items-center gap-1 text-[10px] text-slate-500">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </section>
  );
};
