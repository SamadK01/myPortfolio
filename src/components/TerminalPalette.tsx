import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  GITHUB_LABS,
  NPM_PACKAGES,
  PROFILE,
  SAAS_SUITE,
  SERVICES,
  SKILL_NODES,
} from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

export type SiteTheme = 'emerald' | 'cyan' | 'violet' | 'amber';

interface TerminalPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSkillsGraph: () => void;
  currentTheme?: SiteTheme;
  onChangeTheme?: (theme: SiteTheme) => void;
}

interface OutputEntry {
  id: number;
  command: string;
  lines: React.ReactNode;
}

const SAMAD_ASCII = ` ██████╗  █████╗ ███╗   ███╗ █████╗ ██████╗ 
██╔════╝ ██╔══██╗████╗ ████║██╔══██╗██╔══██╗
███████╗ ███████║██╔████╔██║███████║██║  ██║
╚════██║ ██╔══██║██║╚██╔╝██║██╔══██║██║  ██║
███████║ ██║  ██║██║ ╚═╝ ██║██║  ██║██████╔╝
╚══════╝ ╚═╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═════╝ `;

const HELP_ITEMS: Array<{ cmd: string; desc: string }> = [
  { cmd: 'whoami', desc: 'who is this guy?' },
  { cmd: 'ls', desc: 'list directory' },
  { cmd: 'ls projects/', desc: 'show active projects' },
  { cmd: 'cat bio.txt', desc: 'read bio' },
  { cmd: 'cat skills.txt', desc: 'skills & tech stack' },
  { cmd: 'cat experience.log', desc: 'career & leadership history' },
  { cmd: 'cat npm.json', desc: 'published npm libraries' },
  { cmd: 'cat certs.md', desc: 'certifications & education' },
  { cmd: 'services', desc: 'architecture & mobile consulting' },
  { cmd: 'date', desc: 'world capitals time' },
  { cmd: 'date [city]', desc: 'time in a specific city' },
  { cmd: 'contact', desc: 'contact info' },
  { cmd: 'graph', desc: 'open skills graph' },
  { cmd: 'theme [name]', desc: 'change site theme (emerald|cyan|violet|amber)' },
  { cmd: 'clear', desc: 'clear terminal' },
];

const AUTOCOMPLETE_CMDS = [
  'help',
  'whoami',
  'ls',
  'ls projects/',
  'cat bio.txt',
  'cat skills.txt',
  'cat experience.log',
  'cat npm.json',
  'cat certs.md',
  'services',
  'date',
  'date karachi',
  'date dubai',
  'date london',
  'date tokyo',
  'contact',
  'graph',
  'theme emerald',
  'theme cyan',
  'theme violet',
  'theme amber',
  'clear',
];

const CITY_TIMEZONES: Array<{ key: string; label: string; tz: string }> = [
  { key: 'karachi', label: 'Karachi (PKT)', tz: 'Asia/Karachi' },
  { key: 'pakistan', label: 'Pakistan (PKT)', tz: 'Asia/Karachi' },
  { key: 'dubai', label: 'Dubai (GST)', tz: 'Asia/Dubai' },
  { key: 'riyadh', label: 'Riyadh (AST)', tz: 'Asia/Riyadh' },
  { key: 'london', label: 'London (GMT/BST)', tz: 'Europe/London' },
  { key: 'new york', label: 'New York (EST/EDT)', tz: 'America/New_York' },
  { key: 'ny', label: 'New York (EST/EDT)', tz: 'America/New_York' },
  { key: 'tokyo', label: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
  { key: 'singapore', label: 'Singapore (SGT)', tz: 'Asia/Singapore' },
];

function formatTz(tz: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());
}

export const TerminalPalette: React.FC<TerminalPaletteProps> = ({
  isOpen,
  onClose,
  onOpenSkillsGraph,
  currentTheme = 'emerald',
  onChangeTheme,
}) => {
  const [input, setInput] = useState('');
  const [showBanner, setShowBanner] = useState(true);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [entries, setEntries] = useState<OutputEntry[]>([]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries, showBanner]);

  const renderHelp = () => (
    <div className="space-y-2">
      <div className="text-sky-300">Available commands:</div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-1 pl-2 sm:grid-cols-[200px_1fr]">
        {HELP_ITEMS.map((item) => (
          <React.Fragment key={item.cmd}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (!item.cmd.includes('[')) {
                  executeCommand(item.cmd);
                } else {
                  setInput(item.cmd.replace('[city]', 'dubai').replace('[name]', 'cyan'));
                  inputRef.current?.focus();
                }
              }}
              className="text-left text-emerald-400 transition hover:text-emerald-200 hover:underline"
            >
              {item.cmd}
            </button>
            <div className="text-slate-400">- {item.desc}</div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const buildCommandOutput = (raw: string): React.ReactNode => {
    const trimmed = raw.trim();
    const lower = trimmed.toLowerCase();

    if (lower === 'help') {
      return renderHelp();
    }

    if (lower === 'whoami' || lower === 'about') {
      return (
        <div className="space-y-1.5 text-slate-300">
          <div className="font-semibold text-emerald-300">
            {PROFILE.name} — {PROFILE.role}
          </div>
          <p>{PROFILE.bio[0]}</p>
          <p className="text-sky-300/90">
            Currently: Senior React Native Dev @ Verge Systems (Team Lead of 3) &amp; Founder @ WSK Commerce / SKademy / ToolPact.
          </p>
        </div>
      );
    }

    if (lower === 'ls' || lower === 'ls -la' || lower === 'dir') {
      const files = [
        { name: 'bio.txt', action: 'cat bio.txt', isDir: false },
        { name: 'skills.txt', action: 'cat skills.txt', isDir: false },
        { name: 'experience.log', action: 'cat experience.log', isDir: false },
        { name: 'npm.json', action: 'cat npm.json', isDir: false },
        { name: 'certs.md', action: 'cat certs.md', isDir: false },
        { name: 'projects/', action: 'ls projects/', isDir: true },
      ];
      return (
        <div className="flex flex-wrap gap-x-5 gap-y-1.5">
          {files.map((f) => (
            <button
              key={f.name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(f.action);
              }}
              className={`hover:underline ${
                f.isDir ? 'font-semibold text-sky-400' : 'text-emerald-300'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      );
    }

    if (lower === 'ls projects/' || lower === 'ls projects' || lower === 'projects') {
      return (
        <div className="space-y-2.5">
          <div className="rounded border border-emerald-500/20 bg-emerald-950/20 p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-emerald-300">
                hireside/ (Job Seeker &amp; B2B Recruiter)
              </span>
              <span className="text-[11px] text-sky-300">iOS &amp; Android Live</span>
            </div>
            <div className="mt-1 text-slate-300">
              React Native, TypeScript, offline-first SQLite, JWT auth, FCM push notifications, deep linking.
            </div>
            <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
              <a
                href="https://play.google.com/store/search?q=HireSide%20Verge&c=apps"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline"
              >
                Google Play ↗
              </a>
              <a
                href="https://apps.apple.com/search?term=HireSide"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 underline"
              >
                App Store ↗
              </a>
              <a
                href="https://dev.hireside.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 underline"
              >
                dev.hireside.com ↗
              </a>
            </div>
          </div>

          <div className="rounded border border-emerald-500/20 bg-emerald-950/20 p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-emerald-300">
                safco-ecredit/ (SAFCO Microfinance)
              </span>
              <span className="text-[11px] text-sky-300">Google Play Live</span>
            </div>
            <div className="mt-1 text-slate-300">
              E-banking &amp; micro-loan client app with encrypted offline SQLite, biometric login, and automated loan pipelines.
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.verge.safco_ecredit"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[11px] text-emerald-400 underline"
            >
              Google Play (com.verge.safco_ecredit) ↗
            </a>
          </div>

          <div className="rounded border border-emerald-500/20 bg-emerald-950/20 p-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-emerald-300">
                toolspact-mobile/ (Private Pocket Utility Suite)
              </span>
              <span className="text-[11px] text-sky-300">24 Tools · 17 Offline</span>
            </div>
            <div className="mt-1 text-slate-300">
              React Native mobile utility app: Compress Image, PDF Hub, Doc Scanner, Remove BG (AI/Web), Video Compressor across Images, PDFs, Docs, Dev &amp; Excel.
            </div>
            <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
              <a
                href="https://tools.wskcommerce.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 underline"
              >
                tools.wskcommerce.com ↗
              </a>
              <a
                href="https://github.com/SamadK01/toolspact-mobile-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline"
              >
                GitHub Repo ↗
              </a>
            </div>
          </div>

          {SAAS_SUITE.map((s) => (
            <div
              key={s.id}
              className="rounded border border-emerald-500/15 bg-emerald-950/15 p-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-emerald-300">{s.id}/</span>
                <span className="text-[11px] text-slate-400">{s.badge}</span>
              </div>
              <div className="mt-0.5 text-slate-300">{s.tagline}</div>
              {s.liveUrl && (
                <a
                  href={s.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-[11px] text-sky-300 underline"
                >
                  {s.liveUrl} ↗
                </a>
              )}
            </div>
          ))}

          <div className="text-slate-400">
            <span className="text-sky-300">labs/:</span>{' '}
            {GITHUB_LABS.map((l) => l.name).join('  ·  ')}
          </div>
        </div>
      );
    }

    if (lower === 'cat bio.txt' || lower === 'bio') {
      return (
        <div className="space-y-2 text-slate-300">
          {PROFILE.bio.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      );
    }

    if (lower === 'cat skills.txt' || lower === 'skills') {
      const groups = [
        {
          label: 'Mobile Core',
          items: SKILL_NODES.filter((s) => s.category === 'mobile').map((s) => s.label),
        },
        {
          label: 'Offline & Security',
          items: SKILL_NODES.filter((s) => s.category === 'offline').map((s) => s.label),
        },
        {
          label: 'Multi-Tenant SaaS',
          items: SKILL_NODES.filter((s) => s.category === 'fullstack').map((s) => s.label),
        },
        {
          label: 'CI/CD & AI',
          items: SKILL_NODES.filter((s) => s.category === 'devops').map((s) => s.label),
        },
      ];
      return (
        <div className="space-y-1.5">
          {groups.map((g) => (
            <div key={g.label}>
              <span className="text-sky-300">{g.label}: </span>
              <span className="text-slate-300">{g.items.join(' · ')}</span>
            </div>
          ))}
          <div>
            <span className="text-sky-300">Additional SDKs &amp; QA: </span>
            <span className="text-slate-300">
              Flutter · Biometric Auth · AES-256 Encryption · Google Maps SDK · Google Login · Jest · Detox · Flipper · Kotlin &amp; Swift (working knowledge)
            </span>
          </div>
        </div>
      );
    }

    if (lower === 'services') {
      return (
        <div className="space-y-2">
          {SERVICES.map((srv) => (
            <div key={srv.title} className="border-l border-emerald-500/40 pl-3">
              <div className="font-semibold text-emerald-300">{srv.title}</div>
              <div className="text-slate-300">{srv.detail}</div>
            </div>
          ))}
        </div>
      );
    }

    if (lower === 'cat experience.log' || lower === 'experience') {
      return (
        <div className="space-y-2.5">
          {EXPERIENCE.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="border-l border-emerald-500/40 pl-3">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-emerald-300">
                  {exp.role} @ {exp.company}
                </span>
                <span className="text-slate-500">{exp.period}</span>
              </div>
              {exp.bullets.map((b) => (
                <div key={b} className="text-slate-300">
                  - {b}
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    }

    if (lower === 'cat npm.json' || lower === 'npm') {
      return (
        <div className="space-y-1.5">
          {NPM_PACKAGES.map((pkg) => (
            <div key={pkg.name}>
              <a
                href={pkg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline"
              >
                {pkg.name} ({pkg.stars}) ↗
              </a>{' '}
              <span className="text-slate-400">— {pkg.tagline}</span>
              <div className="text-[11px] text-slate-500">
                {pkg.installCmd} ·{' '}
                <a
                  href={pkg.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 underline"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (lower === 'cat certs.md' || lower === 'certs' || lower === 'education') {
      return (
        <div className="space-y-1.5 text-slate-300">
          <div>
            <span className="text-sky-300">{EDUCATION.degree}</span> — {EDUCATION.school} (
            {EDUCATION.period} · {EDUCATION.cgpa})
          </div>
          {CERTIFICATIONS.map((c) => (
            <div key={`${c.issuer}-${c.title}`}>
              • <span className="text-emerald-300">{c.issuer}</span>: {c.title}
            </div>
          ))}
        </div>
      );
    }

    if (lower === 'date' || lower.startsWith('date ')) {
      const arg = lower.replace(/^date\s*/, '').trim();
      if (!arg) {
        const capitals = [
          { label: 'Karachi (PKT)', tz: 'Asia/Karachi' },
          { label: 'Dubai (GST)', tz: 'Asia/Dubai' },
          { label: 'London (GMT)', tz: 'Europe/London' },
          { label: 'New York (EST)', tz: 'America/New_York' },
          { label: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
        ];
        return (
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-[180px_1fr]">
            {capitals.map((c) => (
              <React.Fragment key={c.label}>
                <span className="text-sky-300">{c.label}</span>
                <span className="text-slate-300">{formatTz(c.tz)}</span>
              </React.Fragment>
            ))}
          </div>
        );
      }

      const match = CITY_TIMEZONES.find(
        (c) => c.key === arg || c.label.toLowerCase().includes(arg)
      );
      if (!match) {
        return (
          <div className="text-amber-300">
            Unknown city &ldquo;{arg}&rdquo;. Try: karachi, dubai, riyadh, london, new york, singapore, tokyo.
          </div>
        );
      }
      return (
        <div className="text-slate-200">
          <span className="text-sky-300">{match.label}: </span>
          {formatTz(match.tz)}
        </div>
      );
    }

    if (lower === 'contact') {
      return (
        <div className="space-y-1">
          <div>
            <span className="text-sky-300">Email: </span>
            <a href={`mailto:${PROFILE.email}`} className="text-emerald-300 underline">
              {PROFILE.email}
            </a>
          </div>
          <div>
            <span className="text-sky-300">WhatsApp: </span>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 underline"
            >
              {PROFILE.whatsapp} ↗
            </a>
          </div>
          <div>
            <span className="text-sky-300">GitHub: </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 underline"
            >
              {PROFILE.githubUrl} ↗
            </a>
          </div>
          <div>
            <span className="text-sky-300">LinkedIn: </span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 underline"
            >
              {PROFILE.linkedinUrl} ↗
            </a>
          </div>
          <div>
            <span className="text-sky-300">Resume: </span>
            <a
              href={PROFILE.cvUrl}
              download="Samad-Khalid-CV.pdf"
              className="text-violet-300 underline"
            >
              Download Samad-Khalid-CV.pdf ↓
            </a>
          </div>
        </div>
      );
    }

    if (lower === 'graph') {
      window.setTimeout(() => {
        onClose();
        onOpenSkillsGraph();
      }, 150);
      return <div className="text-emerald-300">Launching full-screen Skills Graph...</div>;
    }

    if (lower === 'theme' || lower.startsWith('theme ')) {
      const arg = lower.replace(/^theme\s*/, '').trim() as SiteTheme | '';
      const valid: SiteTheme[] = ['emerald', 'cyan', 'violet', 'amber'];
      if (!arg) {
        return (
          <div className="text-slate-300">
            Current theme: <span className="text-emerald-300">{currentTheme}</span> · Available:{' '}
            {valid.map((t) => (
              <button
                key={t}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  executeCommand(`theme ${t}`);
                }}
                className="mr-2 text-sky-300 underline"
              >
                {t}
              </button>
            ))}
          </div>
        );
      }
      if (!valid.includes(arg)) {
        return (
          <div className="text-amber-300">
            Unknown theme &ldquo;{arg}&rdquo;. Choose: emerald, cyan, violet, amber.
          </div>
        );
      }
      onChangeTheme?.(arg);
      return (
        <div className="text-emerald-300">
          Site accent theme switched to <span className="font-semibold">{arg}</span>.
        </div>
      );
    }

    return (
      <div className="text-rose-300/90">
        bash: {trimmed}: command not found. Type <span className="text-emerald-400">help</span> for available commands.
      </div>
    );
  };

  const executeCommand = (rawCmd: string) => {
    const clean = rawCmd.trim();
    if (!clean) return;
    soundEngine.playClick(640, 0.03);

    setCmdHistory((prev) => [...prev, clean]);
    setHistoryCursor(-1);

    if (clean.toLowerCase() === 'clear') {
      setShowBanner(false);
      setEntries([]);
      setInput('');
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: clean,
        lines: buildCommandOutput(clean),
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        historyCursor === -1 ? cmdHistory.length - 1 : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextIdx);
      setInput(cmdHistory[nextIdx]);
      soundEngine.playKeyTick();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === -1) return;
      if (historyCursor >= cmdHistory.length - 1) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const nextIdx = historyCursor + 1;
        setHistoryCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
      soundEngine.playKeyTick();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = AUTOCOMPLETE_CMDS.find((c) => c.startsWith(q));
      if (match) {
        soundEngine.playKeyTick();
        setInput(match);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Samad Khalid Interactive Terminal"
        className="crt-terminal flex min-h-[340px] max-h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl font-mono text-xs sm:text-[13px]"
        onClick={(e) => {
          e.stopPropagation();
          const sel = window.getSelection()?.toString();
          if (!sel && !(e.target as HTMLElement).closest('a, button')) {
            inputRef.current?.focus();
          }
        }}
      >
        {/* macOS-style CRT Top Window Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-emerald-500/20 bg-[#08110c] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="h-3 w-3 rounded-full bg-[#ff5f56] transition hover:brightness-110"
            />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>

          <div className="text-[11.5px] tracking-wide text-slate-400">
            samad@wskcommerce:~
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded p-0.5 text-slate-500 transition hover:text-emerald-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Terminal Output Area */}
        <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 leading-relaxed sm:px-6">
          {showBanner && (
            <div className="mb-4">
              <pre className="overflow-x-auto text-[7px] leading-[1.15] font-bold text-violet-400 drop-shadow-[0_0_12px_rgba(167,139,250,0.35)] sm:text-[10.5px]">
                {SAMAD_ASCII}
              </pre>
              <div className="mt-3 text-[11.5px] text-sky-300 sm:text-xs">
                Senior Mobile Engineer · React Native · Multi-Tenant SaaS · Open Source
              </div>
              <div className="my-2.5 h-px w-full max-w-lg bg-emerald-500/25" />
              <div className="text-slate-400">
                Type{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeCommand('help');
                  }}
                  className="text-emerald-400 underline decoration-emerald-400/40 transition hover:text-emerald-200"
                >
                  help
                </button>{' '}
                to see available commands.
              </div>
            </div>
          )}

          {/* Command History Log */}
          {entries.length > 0 && (
            <div className="mb-3 space-y-4">
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-emerald-400">
                      samad@wskcommerce:~$
                    </span>
                    <span className="text-slate-100">{entry.command}</span>
                  </div>
                  <div>{entry.lines}</div>
                </div>
              ))}
            </div>
          )}

          {/* Inline Active Shell Prompt (flows directly below banner/output) */}
          <div className="flex items-center gap-2 pt-1">
            <span className="shrink-0 font-semibold text-emerald-400">
              samad@wskcommerce:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => {
                soundEngine.playKeyTick();
                setInput(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal command input"
              className="w-full bg-transparent text-slate-100 caret-emerald-400 focus:outline-none"
            />
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};
