import React, { useEffect, useState } from 'react';
import { Award, Cpu, GitBranch, Layers, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PRODUCTION_IMPACT = [
  {
    icon: Smartphone,
    title: 'End-to-End Mobile Delivery',
    detail:
      'Production iOS & Android apps shipped to App Store & Google Play (React Native, TypeScript, Native Bridges).',
    accent: 'text-emerald-400',
  },
  {
    icon: Layers,
    title: 'Multi-Tenant SaaS Architecture',
    detail:
      'Scalable retail POS, e-commerce, and educational ERPs running live in production (WSK Commerce, SKademy, ToolPact).',
    accent: 'text-cyan-400',
  },
  {
    icon: Cpu,
    title: 'AI-Augmented Engineering & Open Source',
    detail:
      'Author of published npm libraries (react-native-ultrastore on MMKV) and modern AI-powered product workflows.',
    accent: 'text-sky-400',
  },
  {
    icon: GitBranch,
    title: 'Offline-First & Automated CI/CD',
    detail:
      'Resilient local-first architectures, real-time sockets, and automated GitHub Actions + Fastlane release pipelines.',
    accent: 'text-violet-400',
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
    className={`inline-block rounded-md border px-1.5 py-0.5 font-mono text-[12px] font-medium transition ${tone === 'emerald'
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
      className="glass-card glass-card-interactive flex h-full flex-col justify-between rounded-2xl p-6"
    >
      <div>
        {/* Large Centered Executive Circular Avatar (192px) */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-48 w-48 shrink-0 rounded-full p-[3px] shadow-[0_0_40px_rgba(16,185,129,0.28)]">
            <div
              aria-hidden="true"
              className="avatar-gradient-ring absolute inset-0 rounded-full"
            />
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#090e18]">
              {currentSrc ? (
                <img
                  src={currentSrc}
                  alt={PROFILE.name}
                  onError={handleAvatarError}
                  className="h-full w-full object-cover object-[center_14%]"
                />
              ) : (
                <span className="bg-gradient-to-br from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text font-mono text-5xl font-bold tracking-tight text-transparent">
                  {PROFILE.initials}
                </span>
              )}
            </div>
            <span
              title="Available for Remote & Relocation"
              className="absolute right-3.5 bottom-3.5 h-4 w-4 rounded-full border-2 border-[#090e18] bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.95)]"
            />
          </div>

          {/* Availability Pill + Live PKT Clock */}
          <div className="mt-4 flex flex-col items-center gap-1.5">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[10.5px] font-medium tracking-tight text-emerald-300">
              <Award className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{PROFILE.subtitleBadge}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-slate-950/60 px-2.5 py-0.5 font-mono text-[10.5px] text-slate-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
              <span>PKT {pktTime}</span>
            </div>
          </div>

          <h1 className="mt-3.5 text-xl font-bold leading-snug tracking-tight text-white">
            {PROFILE.headline}
          </h1>
        </div>

        {/* Highlighted Scannable Bio Paragraphs */}
        <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-slate-300/95">
          <p>
            Senior Software Engineer with 5+ years of engineering experience shipping production iOS &amp; Android apps to the App Store and Google Play using{' '}
            <AccentPill tone="emerald">React Native</AccentPill>,{' '}
            <AccentPill tone="cyan">TypeScript</AccentPill>, and native bridges.
          </p>
          <p>
            Architects multi-tenant SaaS platforms (<AccentPill tone="emerald">WSK Commerce</AccentPill>,{' '}
            <AccentPill tone="cyan">SKademy</AccentPill>,{' '}
            <AccentPill tone="emerald">ToolPact</AccentPill>) end-to-end on React, Next.js, and Node.js, leads a 3-developer mobile team, and builds offline-first architectures backed by automated{' '}
            <AccentPill tone="cyan">GitHub Actions &amp; Fastlane</AccentPill> CI/CD pipelines.
          </p>
          <p>
            Published open-source npm author (<AccentPill tone="emerald">react-native-ultrastore</AccentPill> on MMKV) leveraging modern AI-augmented engineering workflows. Open to global remote roles and international relocation.
          </p>
        </div>
      </div>

      {/* Bottom Production Impact Widget */}
      <div className="mt-6 rounded-xl border border-white/[0.07] bg-slate-950/65 p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
            Production Impact
          </span>
          <span className="font-mono text-[10px] text-slate-400">iOS · Android · SaaS</span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {PRODUCTION_IMPACT.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${item.accent}`} />
                  <span className="text-[11.5px] font-semibold leading-snug text-slate-100">
                    {item.title}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
