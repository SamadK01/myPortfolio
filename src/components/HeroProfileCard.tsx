import React, { useEffect, useState } from 'react';
import { Award, Cpu, GitBranch, Layers, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PRODUCTION_IMPACT = [
  {
    icon: Smartphone,
    kicker: 'Mobile Delivery',
    metric: 'iOS & Android',
    sub: 'App Store & Play Store',
    accent: 'text-emerald-400',
    glow: 'hover:border-emerald-400/35',
  },
  {
    icon: Layers,
    kicker: 'Multi-Tenant SaaS',
    metric: 'WSK · SKademy',
    sub: 'POS, ERP & ToolPact',
    accent: 'text-cyan-400',
    glow: 'hover:border-cyan-400/35',
  },
  {
    icon: Cpu,
    kicker: 'OSS & AI Flow',
    metric: 'MMKV UltraStore',
    sub: 'npm Author · AI-Native',
    accent: 'text-sky-400',
    glow: 'hover:border-sky-400/35',
  },
  {
    icon: GitBranch,
    kicker: 'Offline & CI/CD',
    metric: 'SQLite + Fastlane',
    sub: 'GitHub Actions Pipelines',
    accent: 'text-violet-400',
    glow: 'hover:border-violet-400/35',
  },
];

function formatPktTime(): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());
}

const AccentPill: React.FC<{ children: React.ReactNode; tone?: 'emerald' | 'cyan' }> = ({
  children,
  tone = 'emerald',
}) => (
  <span
    className={`inline-block rounded-md border px-1.5 py-[1px] font-mono text-[11.5px] font-medium transition ${
      tone === 'emerald'
        ? 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200 hover:border-emerald-300/55 hover:bg-emerald-500/20'
        : 'border-cyan-400/30 bg-cyan-500/12 text-cyan-200 hover:border-cyan-300/55 hover:bg-cyan-500/20'
    }`}
  >
    {children}
  </span>
);

export const HeroProfileCard: React.FC = () => {
  // 0 = local /images/samad-profile.jpg, 1 = remote fallback, 2 = SK monogram
  const [avatarStage, setAvatarStage] = useState<0 | 1 | 2>(0);
  const [pktTime, setPktTime] = useState<string>(() => formatPktTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setPktTime(formatPktTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const currentSrc =
    avatarStage === 0
      ? PROFILE.avatarUrl
      : avatarStage === 1
        ? PROFILE.fallbackAvatarUrl
        : null;

  const handleAvatarError = () => {
    setAvatarStage((prev) => (prev === 0 ? 1 : 2));
  };

  return (
    <aside
      data-physics-obstacle="true"
      className="glass-card glass-card-interactive animate-bento flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6 [animation-delay:120ms]"
    >
      <div>
        {/* Executive Centered Portrait with Ambient Halo */}
        <div className="relative flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 h-40 w-40 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-sky-500/10 blur-2xl sm:h-44 sm:w-44"
          />

          <div className="relative h-32 w-32 shrink-0 rounded-full p-[3px] shadow-[0_0_42px_rgba(16,185,129,0.28)] sm:h-40 sm:w-40">
            <div
              aria-hidden="true"
              className="avatar-gradient-ring absolute inset-0 rounded-full"
            />
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#080d17] ring-1 ring-white/10">
              {currentSrc ? (
                <img
                  src={currentSrc}
                  alt={PROFILE.name}
                  onError={handleAvatarError}
                  className="h-full w-full object-cover object-[center_14%]"
                />
              ) : (
                <span className="bg-gradient-to-br from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text font-mono text-4xl font-bold tracking-tight text-transparent">
                  {PROFILE.initials}
                </span>
              )}
            </div>
            <span
              title="Available for Global Remote & Relocation"
              className="absolute right-2.5 bottom-2.5 h-3.5 w-3.5 rounded-full border-2 border-[#080d17] bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.95)]"
            />
          </div>

          {/* Two-Tier Executive Name + Role */}
          <h1 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-white">
            {PROFILE.name}
          </h1>
          <p className="mt-0.5 bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 bg-clip-text font-mono text-xs font-medium text-transparent">
            Senior Mobile &amp; Full Stack Engineer
          </p>

          {/* Compact Status + Live PKT Clock */}
          <div className="mt-3 flex flex-col items-center gap-1.5">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10.5px] font-medium tracking-tight text-emerald-300">
              <Award className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{PROFILE.subtitleBadge}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-slate-950/65 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
              <span>PKT {pktTime}</span>
            </div>
          </div>
        </div>

        {/* Scannable Executive Bio */}
        <div className="mt-5 space-y-2.5 text-[13px] leading-[1.6] text-slate-300/95">
          <p>
            Senior Software Engineer with 5+ years of experience shipping production iOS &amp; Android apps using{' '}
            <AccentPill tone="emerald">React Native</AccentPill>,{' '}
            <AccentPill tone="cyan">TypeScript</AccentPill>, and native bridges.
          </p>
          <p>
            Architects multi-tenant SaaS platforms (<AccentPill tone="emerald">WSK Commerce</AccentPill>,{' '}
            <AccentPill tone="cyan">SKademy</AccentPill>) and free user tools (<AccentPill tone="emerald">ToolPact</AccentPill>) end-to-end on React, Next.js &amp; Node.js, leads a 3-dev mobile team, and ships via{' '}
            <AccentPill tone="cyan">GitHub Actions &amp; Fastlane</AccentPill>.
          </p>
          <p>
            Published open-source npm author (<AccentPill tone="emerald">react-native-ultrastore</AccentPill> on MMKV) using AI-augmented engineering workflows.
          </p>
        </div>
      </div>

      {/* Bottom 2x2 Production Telemetry Widget */}
      <div className="mt-5 rounded-xl border border-white/[0.07] bg-slate-950/60 p-3.5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
            Production Telemetry
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Live Stack
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PRODUCTION_IMPACT.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.kicker}
                className={`rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5 transition ${item.glow} hover:bg-white/[0.045]`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                    {item.kicker}
                  </span>
                  <Icon className={`h-3 w-3 shrink-0 ${item.accent}`} />
                </div>
                <div className="mt-1 text-xs font-semibold tracking-tight text-slate-100">
                  {item.metric}
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] text-slate-400">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
