import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Terminal, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  GITHUB_LABS,
  NPM_PACKAGES,
  PROFILE,
  SAAS_SUITE,
  SKILL_NODES,
} from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface TerminalPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSkillsGraph: () => void;
}

interface CommandDef {
  cmd: string;
  description: string;
}

interface OutputEntry {
  id: number;
  command: string;
  lines: React.ReactNode;
}

const COMMANDS: CommandDef[] = [
  { cmd: 'about', description: 'Summary & mobile leadership background' },
  { cmd: 'experience', description: 'Verge Systems (2022–Present), SaaS Founder, Amzufia & Dipixels' },
  { cmd: 'skills', description: 'Mobile Core, Offline & Security, SaaS & CI/CD stack' },
  { cmd: 'projects', description: 'Hireside Apps, WSK Commerce, SKademy, ToolPact & Labs' },
  { cmd: 'npm', description: 'Published npm packages with install commands' },
  { cmd: 'certs', description: 'Meta, Google, HackerRank, freeCodeCamp & BS Software Eng' },
  { cmd: 'contact', description: 'Email, WhatsApp (+92 340 2801485), GitHub, LinkedIn' },
  { cmd: 'clear', description: 'Clears terminal output' },
];

export const TerminalPalette: React.FC<TerminalPaletteProps> = ({
  isOpen,
  onClose,
  onOpenSkillsGraph,
}) => {
  const [input, setInput] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [history, setHistory] = useState<OutputEntry[]>(() => [
    {
      id: 0,
      command: 'welcome',
      lines: (
        <div className="space-y-1 text-slate-300">
          <div className="text-emerald-300">
            Samad Khalid Interactive Shell · (Ctrl+K / Cmd+K)
          </div>
          <div className="text-slate-400">
            Type a command below or use ↑↓ + Enter to select from the command palette.
          </div>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const outputEndRef = useRef<HTMLDivElement | null>(null);

  const filteredCommands = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (c) => c.cmd.includes(q) || c.description.toLowerCase().includes(q)
    );
  }, [input]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [input, isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const buildOutput = (rawCmd: string): React.ReactNode => {
    const cmd = rawCmd.trim().toLowerCase();

    switch (cmd) {
      case 'about':
        return (
          <div className="space-y-2 text-slate-300">
            <div className="font-semibold text-emerald-300">
              {PROFILE.name} — {PROFILE.role}
            </div>
            <p>{PROFILE.bio[0]}</p>
            <p>{PROFILE.bio[1]}</p>
            <p className="text-cyan-300/90">{PROFILE.bio[2]}</p>
          </div>
        );

      case 'experience':
        return (
          <div className="space-y-3">
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="border-l-2 border-emerald-500/40 pl-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-white">
                    {exp.role} <span className="text-emerald-300">@ {exp.company}</span>
                  </span>
                  <span className="text-[11px] text-slate-400">{exp.period}</span>
                </div>
                <ul className="mt-1 space-y-0.5 text-slate-300">
                  {exp.bullets.map((b) => (
                    <li key={b} className="text-[11.5px] leading-relaxed">
                      • {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 'skills': {
        const grouped = {
          'Mobile Core': SKILL_NODES.filter((s) => s.category === 'mobile').map((s) => s.label),
          'Offline & Security': SKILL_NODES.filter((s) => s.category === 'offline').map((s) => s.label),
          'Multi-Tenant SaaS': SKILL_NODES.filter((s) => s.category === 'fullstack').map((s) => s.label),
          'CI/CD & AI': SKILL_NODES.filter((s) => s.category === 'devops').map((s) => s.label),
        };
        return (
          <div className="space-y-2">
            {Object.entries(grouped).map(([group, items]) => (
              <div key={group} className="text-[12px]">
                <span className="font-semibold text-cyan-300">{group}: </span>
                <span className="text-slate-300">{items.join(' · ')}</span>
              </div>
            ))}
            <div className="pt-1 text-[11px] text-slate-400">
              Languages: TypeScript, JavaScript (ES6+), Kotlin &amp; Swift (working knowledge) · Testing: Jest, Detox
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playModalOpen();
                onClose();
                onOpenSkillsGraph();
              }}
              className="mt-1 inline-flex items-center rounded border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] text-emerald-200 hover:bg-emerald-500/25"
            >
              Open Interactive Skills Graph →
            </button>
          </div>
        );
      }

      case 'projects':
        return (
          <div className="space-y-2.5">
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">Hireside Apps (Job Seeker &amp; B2B Recruiter)</span>
                <span className="text-[10.5px] text-cyan-300">App Store &amp; Google Play</span>
              </div>
              <div className="mt-0.5 text-[11.5px] text-slate-300">
                React Native, TypeScript, offline-first SQLite, JWT auth, FCM push notifications, deep linking, request batching.
              </div>
              <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
                <a
                  href="https://play.google.com/store/search?q=HireSide%20Verge&c=apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 underline decoration-emerald-400/40 hover:text-emerald-200"
                >
                  Google Play ↗
                </a>
                <a
                  href="https://apps.apple.com/search?term=HireSide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 underline decoration-cyan-400/40 hover:text-cyan-200"
                >
                  App Store ↗
                </a>
                <a
                  href="https://dev.hireside.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-300 underline decoration-sky-400/40 hover:text-sky-200"
                >
                  dev.hireside.com ↗
                </a>
              </div>
            </div>

            {SAAS_SUITE.map((s) => (
              <div key={s.id} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-white">{s.name}</span>
                  <span className="text-[10.5px] text-emerald-300">{s.badge}</span>
                </div>
                <div className="mt-0.5 text-[11.5px] text-slate-300">{s.tagline}</div>
                {s.liveUrl && (
                  <a
                    href={s.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[11px] text-cyan-300 underline decoration-cyan-400/40 hover:text-cyan-200"
                  >
                    {s.liveUrl} ↗
                  </a>
                )}
              </div>
            ))}

            <div className="text-[11px] text-slate-400">
              GitHub Labs: {GITHUB_LABS.map((l) => `${l.name} (${l.tagline})`).join(' · ')}
            </div>
          </div>
        );

      case 'npm':
        return (
          <div className="space-y-2">
            {NPM_PACKAGES.map((pkg) => (
              <div key={pkg.name} className="text-[12px]">
                <a
                  href={pkg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-300 underline decoration-emerald-400/40 hover:text-emerald-200"
                >
                  {pkg.name} ({pkg.stars}) ↗
                </a>
                <span className="text-slate-400"> — {pkg.tagline}</span>
                <div className="flex flex-wrap gap-3 text-[11px] text-slate-500">
                  <span>{pkg.installCmd}</span>
                  <a
                    href={pkg.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400/80 underline decoration-cyan-400/30 hover:text-cyan-300"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        );

      case 'certs':
      case 'education':
        return (
          <div className="space-y-2 text-[12px] text-slate-300">
            <div>
              <span className="font-semibold text-white">{EDUCATION.degree}</span> ·{' '}
              <span className="text-emerald-300">{EDUCATION.school}</span> ({EDUCATION.period}) ·{' '}
              <span className="text-cyan-300">{EDUCATION.cgpa}</span>
            </div>
            <div className="space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">
                Verified Certifications
              </div>
              {CERTIFICATIONS.map((c) => (
                <div key={`${c.issuer}-${c.title}`} className="text-[11.5px]">
                  • <span className="text-emerald-300">{c.issuer}</span> — {c.title}
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-400">
              Languages: {EDUCATION.languages.join(' · ')}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-1.5 text-[12px]">
            <div>
              <span className="text-slate-400">Email: </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-emerald-300 underline decoration-emerald-400/40"
              >
                {PROFILE.email}
              </a>
            </div>
            <div>
              <span className="text-slate-400">WhatsApp: </span>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 underline decoration-emerald-400/40"
              >
                {PROFILE.whatsapp} ↗
              </a>
            </div>
            <div>
              <span className="text-slate-400">GitHub: </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline decoration-cyan-400/40"
              >
                {PROFILE.githubUrl} ↗
              </a>
            </div>
            <div>
              <span className="text-slate-400">LinkedIn: </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 underline decoration-sky-400/40"
              >
                {PROFILE.linkedinUrl} ↗
              </a>
            </div>
            <div className="text-[11px] text-slate-400">
              Availability: Remote / Onsite / Contract · Notice period: {PROFILE.noticePeriod}
            </div>
          </div>
        );

      case 'help':
        return (
          <div className="grid grid-cols-1 gap-1 text-[11.5px] sm:grid-cols-2">
            {COMMANDS.map((c) => (
              <div key={c.cmd}>
                <span className="text-emerald-300">{c.cmd}</span>
                <span className="text-slate-400"> — {c.description}</span>
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="text-amber-300">
            Command not found: <span className="font-semibold">{rawCmd}</span>. Try{' '}
            <span className="text-emerald-300">about</span>,{' '}
            <span className="text-emerald-300">experience</span>,{' '}
            <span className="text-emerald-300">skills</span>,{' '}
            <span className="text-emerald-300">projects</span>,{' '}
            <span className="text-emerald-300">npm</span>,{' '}
            <span className="text-emerald-300">certs</span>,{' '}
            <span className="text-emerald-300">contact</span>, or{' '}
            <span className="text-emerald-300">clear</span>.
          </div>
        );
    }
  };

  const runCommand = (rawCmd: string) => {
    const clean = rawCmd.trim();
    if (!clean) return;
    soundEngine.playClick(640, 0.03);
    if (clean.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: clean,
        lines: buildOutput(clean),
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

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        soundEngine.playKeyTick();
        setSelectedIdx((prev) => (prev + 1) % filteredCommands.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        soundEngine.playKeyTick();
        setSelectedIdx((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const candidate = filteredCommands[selectedIdx];
      if (candidate) {
        soundEngine.playKeyTick();
        setInput(candidate.cmd);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const trimmed = input.trim().toLowerCase();
      const exactMatch = COMMANDS.find((c) => c.cmd === trimmed) || trimmed === 'education';
      if (exactMatch || (trimmed && filteredCommands.length === 0)) {
        runCommand(trimmed);
      } else if (filteredCommands[selectedIdx]) {
        runCommand(filteredCommands[selectedIdx].cmd);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Terminal and Command Palette"
        className="glass-modal flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-slate-950/80 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-emerald-400" />
              <span>samad@wskcommerce:~</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-1 text-slate-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Prompt Input */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] bg-[#060a11] px-4 py-3 text-xs sm:text-[13px]">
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
            placeholder="type a command (about, experience, skills, projects, npm, certs, contact, clear)..."
            spellCheck={false}
            autoComplete="off"
            className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
          />
        </div>

        {/* Command Palette Selector + Terminal Output */}
        <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-[240px_1fr]">
          {/* Left Command Palette List */}
          <div className="max-h-44 overflow-y-auto border-b border-white/[0.07] bg-slate-950/60 p-2 md:max-h-none md:border-b-0 md:border-r">
            <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-slate-500">
              Commands
            </div>
            <div className="space-y-0.5">
              {filteredCommands.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.cmd}
                    type="button"
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => runCommand(item.cmd)}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition ${isSelected
                        ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/35'
                        : 'text-slate-300 hover:bg-white/[0.04]'
                      }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold">{item.cmd}</div>
                      <div className="truncate text-[10px] text-slate-400">
                        {item.description}
                      </div>
                    </div>
                    {isSelected && (
                      <CornerDownLeft className="ml-2 h-3 w-3 shrink-0 text-emerald-300" />
                    )}
                  </button>
                );
              })}
              {filteredCommands.length === 0 && (
                <div className="px-2.5 py-2 text-[11px] text-slate-500">
                  Press Enter to execute &ldquo;{input}&rdquo;
                </div>
              )}
            </div>
          </div>

          {/* Right Terminal Log */}
          <div className="h-[320px] overflow-y-auto bg-[#05080f]/95 p-4 text-xs leading-relaxed md:h-[380px]">
            {history.length === 0 ? (
              <div className="text-slate-500">
                Terminal cleared. Select a command or type <span className="text-emerald-300">help</span>.
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-[11.5px]">
                      <span className="text-emerald-400">samad@wskcommerce:~$</span>
                      <span className="text-white">{entry.command}</span>
                    </div>
                    <div className="pl-2">{entry.lines}</div>
                  </div>
                ))}
              </div>
            )}
            <div ref={outputEndRef} />
          </div>
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-slate-950/85 px-4 py-2 text-[10.5px] text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                ↑↓
              </kbd>{' '}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                ↵
              </kbd>{' '}
              select
            </span>
            <span>
              <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-slate-200">
                esc
              </kbd>{' '}
              close
            </span>
          </div>

          <span className="text-slate-500">Samad Khalid · Portfolio CLI</span>
        </div>
      </div>
    </div>
  );
};
