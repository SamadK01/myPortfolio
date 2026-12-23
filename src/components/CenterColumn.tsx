import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Globe,
  Layers,
  Network,
  Package,
  Smartphone,
  Sparkles,
  Store,
} from 'lucide-react';
import { NPM_PACKAGES, PROJECTS, type ProjectItem } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface CenterColumnProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenUltraStore: () => void;
}

const GooglePlaySvg: React.FC<{ className?: string }> = ({ className = 'h-3 w-3' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.244 11.247l2.63 2.63-9.95 5.664c-.42.24-.88.34-1.31.305l8.63-8.599zm3.743-1.992l2.587 1.473c.887.505.887 1.411 0 1.916l-2.587 1.473-2.912-2.912 2.912-2.95zM7.534 2.645l9.95 5.664-2.63 2.63-8.63-8.6c.43-.034.89.067 1.31.306z" />
  </svg>
);

const AppleStoreSvg: React.FC<{ className?: string }> = ({ className = 'h-3 w-3' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
  </svg>
);

const GitHubMiniSvg: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const MiniConstellationPreview: React.FC = () => (
  <svg
    viewBox="0 0 120 56"
    className="hidden h-14 w-28 shrink-0 rounded-xl border border-white/[0.06] bg-slate-950/60 p-1.5 sm:block"
    aria-hidden="true"
  >
    <g stroke="rgba(52, 211, 153, 0.35)" strokeWidth="1">
      <line x1="22" y1="28" x2="54" y2="14" />
      <line x1="22" y1="28" x2="52" y2="42" />
      <line x1="54" y1="14" x2="88" y2="20" />
      <line x1="52" y1="42" x2="88" y2="20" />
      <line x1="52" y1="42" x2="98" y2="42" />
      <line x1="88" y1="20" x2="98" y2="42" />
    </g>
    <circle cx="22" cy="28" r="4" fill="#10b981" className="animate-pulse" />
    <circle cx="54" cy="14" r="3.2" fill="#06b6d4" />
    <circle cx="52" cy="42" r="3.5" fill="#38bdf8" />
    <circle cx="88" cy="20" r="4.2" fill="#10b981" />
    <circle cx="98" cy="42" r="3" fill="#a78bfa" />
  </svg>
);

const PROJECT_ICONS: Record<ProjectItem['id'], React.ReactNode> = {
  'skills-graph': <Network className="h-4 w-4 text-emerald-400" />,
  hireside: <Smartphone className="h-4 w-4 text-cyan-400" />,
  'saas-suite': <Store className="h-4 w-4 text-emerald-400" />,
  'github-labs': <Code2 className="h-4 w-4 text-sky-400" />,
};

const BADGE_CLASSES: Record<ProjectItem['badgeTone'], string> = {
  emerald: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300',
  cyan: 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300',
  sky: 'border-sky-400/25 bg-sky-500/10 text-sky-300',
  violet: 'border-violet-400/25 bg-violet-500/10 text-violet-300',
};

const SAAS_PILLS = [
  { name: 'WSK Commerce', sub: 'Retail POS & ERP', url: 'https://wskcommerce.com' },
  { name: 'SKademy ERP', sub: '4-Portal School', url: 'https://skademy.wskcommerce.com' },
  { name: 'ToolPact', sub: 'Free Web & App', url: 'https://tools.wskcommerce.com/' },
  { name: 'Anjum Art Press', sub: 'Printing & Packaging', url: 'https://anjumpress.com/' },
];

export const CenterColumn: React.FC<CenterColumnProps> = ({
  onSelectProject,
  onOpenUltraStore,
}) => {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  const handleCopyInstall = async (
    e: React.MouseEvent,
    pkgName: string,
    cmd: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    soundEngine.playClick(640, 0.03);
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      const input = document.createElement('input');
      input.value = cmd;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedPkg(pkgName);
    window.setTimeout(() => setCopiedPkg(null), 1800);
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* 4 Stacked Interactive Feature / Project Cards */}
      {PROJECTS.map((project, index) => (
        <div
          key={project.id}
          role="button"
          tabIndex={0}
          data-physics-obstacle="true"
          onClick={() => {
            soundEngine.playModalOpen();
            onSelectProject(project);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              soundEngine.playModalOpen();
              onSelectProject(project);
            }
          }}
          style={{ animationDelay: `${60 + index * 55}ms` }}
          className="glass-card glass-card-interactive animate-bento group w-full cursor-pointer rounded-2xl p-4.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-slate-900/80 shadow-inner transition group-hover:border-emerald-400/35 group-hover:bg-slate-900">
                {PROJECT_ICONS[project.id]}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-500">
                    0{index + 1}
                  </span>
                  <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-slate-100 transition group-hover:text-white">
                    {project.title}
                  </h2>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${BADGE_CLASSES[project.badgeTone]}`}
                  >
                    {project.badge}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-slate-400 group-hover:text-slate-300">
                  {project.subtitle}
                </p>

                {/* Bespoke Card 03: 4-tile Live SaaS, Free Tools & Client Web showcase */}
                {project.id === 'saas-suite' ? (
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SAAS_PILLS.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick(600, 0.025);
                        }}
                        className="group/pill flex items-center justify-between gap-1.5 rounded-lg border border-white/[0.07] bg-slate-950/55 px-2.5 py-2 transition hover:border-emerald-400/45 hover:bg-emerald-500/10"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                            <span className="truncate font-mono text-[11px] font-semibold text-slate-100 group-hover/pill:text-emerald-200">
                              {item.name}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate pl-3 font-mono text-[9.5px] text-slate-400">
                            {item.sub}
                          </div>
                        </div>
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-slate-500 transition group-hover/pill:text-emerald-300" />
                      </a>
                    ))}
                  </div>
                ) : project.storeLinks && project.storeLinks.length > 0 ? (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.storeLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playClick(600, 0.025);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-500/[0.08] px-2.5 py-1 font-mono text-[10.5px] text-emerald-200 transition hover:border-emerald-300/60 hover:bg-emerald-500/20 hover:text-white"
                      >
                        {link.platform === 'play' ? (
                          <GooglePlaySvg className="h-3 w-3 text-emerald-300" />
                        ) : link.platform === 'apple' ? (
                          <AppleStoreSvg className="h-3 w-3 text-slate-200" />
                        ) : (
                          <Globe className="h-3 w-3 text-cyan-300" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-2.5 w-2.5 opacity-80" />
                      </a>
                    ))}
                  </div>
                ) : (
                  project.metrics &&
                  project.metrics.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-cyan-200/90"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {project.id === 'skills-graph' && <MiniConstellationPreview />}
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.02] text-slate-400 transition group-hover:border-emerald-400/40 group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Section: PUBLISHED OPEN-SOURCE NPM PACKAGES */}
      <section
        data-physics-obstacle="true"
        style={{ animationDelay: '280ms' }}
        className="glass-card glass-card-interactive animate-bento rounded-2xl p-5"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-emerald-400" />
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
              OPEN SOURCE &amp; NPM PACKAGES
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-emerald-300/80">
            <Sparkles className="h-3 w-3" />
            <span>3 published</span>
          </span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {NPM_PACKAGES.map((pkg) => {
            const isUltraStore = pkg.name === 'react-native-ultrastore';
            return (
              <div
                key={pkg.name}
                role={isUltraStore ? 'button' : undefined}
                tabIndex={isUltraStore ? 0 : undefined}
                onClick={
                  isUltraStore
                    ? () => {
                        soundEngine.playModalOpen();
                        onOpenUltraStore();
                      }
                    : undefined
                }
                onKeyDown={
                  isUltraStore
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          soundEngine.playModalOpen();
                          onOpenUltraStore();
                        }
                      }
                    : undefined
                }
                className={`group flex flex-col gap-1.5 py-3 first:pt-1 last:pb-0 ${
                  isUltraStore
                    ? '-mx-2 cursor-pointer rounded-xl px-2 transition hover:bg-emerald-500/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50'
                    : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                    <a
                      href={pkg.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick(580, 0.025);
                      }}
                      className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300 transition hover:text-emerald-200"
                    >
                      <Package className="h-3.5 w-3.5 shrink-0 text-emerald-400/80" />
                      <span className="truncate">{pkg.name}</span>
                      <span className="rounded bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
                        {pkg.stars}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition group-hover:opacity-100" />
                    </a>

                    <a
                      href={pkg.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${pkg.name} on GitHub`}
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick(560, 0.025);
                      }}
                      className="inline-flex items-center gap-1 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-white/25 hover:text-white"
                    >
                      <GitHubMiniSvg className="h-3 w-3" />
                      <span>GitHub</span>
                    </a>

                    {isUltraStore && (
                      <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                        30x Benchmark
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleCopyInstall(e, pkg.name, pkg.installCmd)}
                    title={`Copy ${pkg.installCmd}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.07] bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-emerald-400/35 hover:text-emerald-300"
                  >
                    {copiedPkg === pkg.name ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5" />
                        <span>{pkg.installCmd}</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[12px] leading-relaxed text-slate-400">
                  {pkg.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
