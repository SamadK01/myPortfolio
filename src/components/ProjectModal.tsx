import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  Smartphone,
  X,
} from 'lucide-react';
import {
  GITHUB_LABS,
  HIRESIDE_APPS,
  SAAS_SUITE,
  type HiresideAppTab,
  type LabProject,
  type ProjectItem,
  type SaasProduct,
} from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

const GooglePlaySvg: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.61-1.335zm11.244 11.247l2.63 2.63-9.95 5.664c-.42.24-.88.34-1.31.305l8.63-8.599zm3.743-1.992l2.587 1.473c.887.505.887 1.411 0 1.916l-2.587 1.473-2.912-2.912 2.912-2.95zM7.534 2.645l9.95 5.664-2.63 2.63-8.63-8.6c.43-.034.89.067 1.31.306z" />
  </svg>
);

const AppleStoreSvg: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
  </svg>
);

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeHiresideId, setActiveHiresideId] = useState<HiresideAppTab['id']>(
    HIRESIDE_APPS[0].id
  );
  const [activeSaasId, setActiveSaasId] = useState<SaasProduct['id']>(SAAS_SUITE[0].id);
  const [activeLabId, setActiveLabId] = useState<LabProject['id']>(GITHUB_LABS[0].id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const currentHireside =
    HIRESIDE_APPS.find((h) => h.id === activeHiresideId) ?? HIRESIDE_APPS[0];
  const currentSaas = SAAS_SUITE.find((s) => s.id === activeSaasId) ?? SAAS_SUITE[0];
  const currentLab = GITHUB_LABS.find((l) => l.id === activeLabId) ?? GITHUB_LABS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-modal relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-300">
              {project.badge}
            </span>
            <h2 className="mt-2.5 text-xl font-bold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-1.5 text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabbed Hireside Apps Showcase (Job Seeker & B2B Recruiter) */}
        {project.id === 'hireside' && (
          <div className="mt-5">
            <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
              {HIRESIDE_APPS.map((app) => {
                const active = app.id === currentHireside.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick(600, 0.025);
                      setActiveHiresideId(app.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>{app.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{currentHireside.name}</h3>
                  <p className="text-xs text-cyan-300">{currentHireside.tagline}</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300">
                  {currentHireside.badge}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">{currentHireside.summary}</p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentHireside.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.07] bg-slate-950/60 px-3.5 py-2.5"
                  >
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-200">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {currentHireside.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {currentHireside.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {currentHireside.playStoreUrl && (
                  <a
                    href={currentHireside.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/30 hover:text-white"
                  >
                    <GooglePlaySvg className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Google Play</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {currentHireside.appStoreUrl && (
                  <a
                    href={currentHireside.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30 hover:text-white"
                  >
                    <AppleStoreSvg className="h-3.5 w-3.5 text-white" />
                    <span>App Store</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {currentHireside.webUrl && (
                  <a
                    href={currentHireside.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition hover:border-emerald-400/40 hover:text-white"
                  >
                    <Globe className="h-3.5 w-3.5 text-cyan-300" />
                    <span>{currentHireside.webLabel ?? 'Live Web'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {currentHireside.githubUrl && (
                  <a
                    href={currentHireside.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30 hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Tabbed SaaS Suite Showcase */}
        {project.id === 'saas-suite' && (
          <div className="mt-5">
            <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
              {SAAS_SUITE.map((item) => {
                const active = item.id === currentSaas.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick(600, 0.025);
                      setActiveSaasId(item.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{currentSaas.name}</h3>
                  <p className="text-xs text-cyan-300">{currentSaas.tagline}</p>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300">
                  {currentSaas.badge}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">{currentSaas.summary}</p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentSaas.architecture.map((arch) => (
                  <div
                    key={arch.label}
                    className="rounded-xl border border-white/[0.07] bg-slate-950/60 px-3.5 py-2.5"
                  >
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                      {arch.label}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-200">{arch.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {currentSaas.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {currentSaas.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
              {currentSaas.liveUrl && (
                <a
                  href={currentSaas.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/30 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Open {currentSaas.urlLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Tabbed GitHub Engineering Labs Showcase */}
        {project.id === 'github-labs' && (
          <div className="mt-5">
            <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
              {GITHUB_LABS.map((lab) => {
                const active = lab.id === currentLab.id;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick(620, 0.025);
                      setActiveLabId(lab.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>{lab.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">{currentLab.name}</h3>
                  <p className="text-xs text-cyan-300">{currentLab.tagline}</p>
                </div>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-sky-300">
                  {currentLab.category}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">{currentLab.summary}</p>

              <div className="space-y-2">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Architecture &amp; Capabilities
                </h4>
                {currentLab.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {currentLab.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {currentLab.liveUrl && (
                  <a
                    href={currentLab.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-4 py-2 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/30 hover:text-white"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Live ({currentLab.liveLabel ?? 'Demo'})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={currentLab.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-4 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30 hover:text-white"
                >
                  <span>View Repo on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
