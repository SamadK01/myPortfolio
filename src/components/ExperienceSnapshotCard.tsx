import React from 'react';
import { Briefcase, GraduationCap, Terminal } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface ExperienceSnapshotCardProps {
  onOpenTerminal: () => void;
}

const TIMELINE = [
  {
    role: 'Senior React Native Dev',
    org: 'Verge Systems · Lead of 3',
    period: '2022–Now',
    active: true,
  },
  {
    role: 'Founder & Engineer',
    org: 'WSK Commerce · SKademy',
    period: '2024–Now',
    active: true,
  },
  {
    role: 'Frontend Developer',
    org: 'Amzufia & Dipixels (15+ Apps)',
    period: '2021',
    active: false,
  },
];

export const ExperienceSnapshotCard: React.FC<ExperienceSnapshotCardProps> = ({
  onOpenTerminal,
}) => {
  return (
    <section
      data-physics-obstacle="true"
      style={{ animationDelay: '110ms' }}
      className="glass-card glass-card-interactive animate-bento rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Briefcase className="h-3.5 w-3.5 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-tight text-slate-100">
            Experience
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playModalOpen();
            onOpenTerminal();
          }}
          className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
        >
          <Terminal className="h-2.5 w-2.5 text-emerald-400" />
          <span>CLI log</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {TIMELINE.map((item) => (
          <div
            key={`${item.role}-${item.period}`}
            className="flex items-start justify-between gap-2 rounded-xl border border-white/[0.05] bg-slate-950/45 px-3 py-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    item.active
                      ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]'
                      : 'bg-slate-500'
                  }`}
                />
                <span className="truncate text-xs font-semibold text-slate-100">
                  {item.role}
                </span>
              </div>
              <p className="mt-0.5 truncate pl-3 font-mono text-[10.5px] text-slate-400">
                {item.org}
              </p>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-emerald-300/90">
              {item.period}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5 font-mono text-[10.5px] text-slate-400">
        <span className="inline-flex items-center gap-1.5 truncate">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate">BS Software Eng · CGPA 3.2</span>
        </span>
        <span className="shrink-0 text-cyan-300/90">Meta · Google</span>
      </div>
    </section>
  );
};
