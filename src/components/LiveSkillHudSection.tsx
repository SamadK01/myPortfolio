import React from 'react';
import { ArrowUpRight, ChevronDown, Cpu } from 'lucide-react';
import {
  CATEGORY_META,
  SKILL_NODES,
  type SkillCategory,
  type SkillNodeMeta,
} from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface LiveSkillHudSectionProps {
  activeCategory: SkillCategory | 'all';
  onChangeCategory: (cat: SkillCategory | 'all') => void;
  activeSkill: SkillNodeMeta;
  onOpenFullGraph: () => void;
}

const FILTER_TABS: Array<{ id: SkillCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All (24)' },
  { id: 'mobile', label: 'Mobile Core' },
  { id: 'offline', label: 'Offline & Security' },
  { id: 'fullstack', label: 'Multi-Tenant SaaS' },
  { id: 'devops', label: 'CI/CD & AI' },
];

export const LiveSkillHudSection: React.FC<LiveSkillHudSectionProps> = ({
  activeCategory,
  onChangeCategory,
  activeSkill,
  onOpenFullGraph,
}) => {
  const catStyle = CATEGORY_META[activeSkill.category];

  return (
    <>
      {/* Subtle scroll-down prompt below the bento grid */}
      <div className="relative z-10 mt-2 mb-6 flex justify-center px-4">
        <a
          href="#network-stage"
          onClick={() => soundEngine.playClick(560, 0.025)}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0a101d]/75 px-4 py-1.5 font-mono text-[10.5px] text-slate-300 backdrop-blur-md transition hover:border-emerald-400/40 hover:text-emerald-200 sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
          <span>Scroll to interact with live skill topology</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
        </a>
      </div>

      {/* Unobstructed Open Physics Playground Viewport */}
      <section
        id="network-stage"
        className="pointer-events-none relative z-10 mx-auto flex min-h-[74vh] w-full max-w-[1380px] flex-col justify-between gap-8 px-4 pt-6 pb-24 sm:min-h-[84vh] sm:px-6 sm:pt-10 sm:pb-24 lg:px-8"
      >
        {/* Top Floating Filter Bar */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#090e1a]/75 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-4 w-4 text-emerald-400" />
            <div>
              <div className="font-mono text-xs font-semibold text-slate-100">
                // LIVE ARCHITECTURE TOPOLOGY
              </div>
              <div className="font-mono text-[10.5px] text-slate-400">
                Hover or drag any floating skill node below · auto-narrating active node
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick(600, 0.025);
                    onChangeCategory(tab.id);
                  }}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition ${
                    active
                      ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                      : 'border-white/[0.07] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                soundEngine.playModalOpen();
                onOpenFullGraph();
              }}
              className="ml-1 inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[10.5px] font-semibold text-cyan-200 transition hover:bg-cyan-500/25 hover:text-white"
            >
              <span>Fullscreen</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Bottom Self-Narrating Active Skill HUD Console */}
        <div
          data-physics-obstacle="true"
          className="glass-card pointer-events-auto mx-auto w-full max-w-4xl rounded-2xl p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium"
                  style={{
                    backgroundColor: catStyle.bg,
                    borderColor: catStyle.border,
                    color: catStyle.text,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ backgroundColor: catStyle.color }}
                  />
                  {activeSkill.categoryLabel}
                </span>

                <h3 className="text-base font-bold tracking-tight text-white">
                  {activeSkill.label}
                </h3>

                <span className="font-mono text-xs text-emerald-300">
                  {activeSkill.years}
                </span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {activeSkill.summary}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Production:
                </span>
                {activeSkill.projects.map((proj) => (
                  <span
                    key={proj}
                    className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] text-emerald-200"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Proficiency & Connections */}
            <div className="flex shrink-0 flex-col gap-2.5 border-t border-white/[0.07] pt-3 md:w-64 md:border-t-0 md:border-l md:pt-0 md:pl-5">
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[10.5px]">
                  <span className="text-slate-400">Proficiency</span>
                  <span className="font-semibold text-cyan-300">
                    {activeSkill.proficiency}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                    style={{ width: `${activeSkill.proficiency}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {activeSkill.connections.slice(0, 4).map((connId) => {
                  const target = SKILL_NODES.find((s) => s.id === connId);
                  if (!target) return null;
                  return (
                    <span
                      key={connId}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {target.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
