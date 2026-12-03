import React, { useState } from 'react';
import { Check, Copy, FileDown, MessageCircle, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface ConnectCardProps {
  onOpenTerminal: () => void;
}

export const ConnectCard: React.FC<ConnectCardProps> = ({ onOpenTerminal }) => {
  const [copiedTarget, setCopiedTarget] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, target: 'email' | 'phone') => {
    soundEngine.playClick(680, 0.03);
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement('input');
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 2200);
  };

  return (
    <section
      data-physics-obstacle="true"
      style={{ animationDelay: '40ms' }}
      className="glass-card glass-card-interactive animate-bento relative rounded-2xl p-5"
    >
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="text-sm font-semibold tracking-tight text-slate-100">Connect</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
          Open to Work
        </span>
      </div>

      {/* One-click Copy Email Button */}
      <button
        type="button"
        onClick={() => handleCopy(PROFILE.email, 'email')}
        className="group relative flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-slate-900/65 px-3.5 py-2.5 text-left transition hover:border-emerald-400/35 hover:bg-slate-900/90"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0 text-cyan-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span className="truncate font-mono text-xs text-slate-200 group-hover:text-white">
            {PROFILE.email}
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10.5px] text-slate-300 transition group-hover:bg-emerald-500/15 group-hover:text-emerald-300">
          {copiedTarget === 'email' ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </span>
      </button>

      {/* Copied Toast */}
      {copiedTarget && (
        <div
          role="status"
          className="pointer-events-none absolute -top-3 right-4 z-30 rounded-full border border-emerald-400/40 bg-emerald-950/95 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300 shadow-lg"
        >
          Copied!
        </div>
      )}

      {/* WhatsApp / Phone + Social & CV Links */}
      <div className="mt-2.5 grid grid-cols-1 gap-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/25 hover:bg-emerald-500/[0.05]">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick(560, 0.025)}
            className="flex min-w-0 flex-1 items-center gap-2.5 hover:text-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="truncate font-mono text-[11.5px]">{PROFILE.whatsapp}</span>
          </a>
          <button
            type="button"
            onClick={() => handleCopy(PROFILE.whatsapp, 'phone')}
            className="shrink-0 rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 transition hover:text-emerald-300"
          >
            {copiedTarget === 'phone' ? 'Copied!' : 'WhatsApp'}
          </button>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundEngine.playClick(560, 0.025)}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
        >
          <span className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-slate-300"
              fill="currentColor"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            GitHub
          </span>
          <span className="font-mono text-[11px] text-slate-400">@{PROFILE.githubUsername} ↗</span>
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundEngine.playClick(560, 0.025)}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/30 hover:bg-sky-500/[0.07] hover:text-white"
        >
          <span className="flex items-center gap-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-sky-400"
              fill="currentColor"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </span>
          <span className="font-mono text-[11px] text-slate-400">/in/abdul-samad71 ↗</span>
        </a>

        <a
          href={PROFILE.cvUrl}
          download="Samad-Khalid-CV.pdf"
          onClick={() => soundEngine.playClick(620, 0.03)}
          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/30 hover:bg-emerald-500/[0.07] hover:text-white"
        >
          <span className="flex items-center gap-2.5">
            <FileDown className="h-4 w-4 text-emerald-400" />
            Download CV
          </span>
          <span className="font-mono text-[11px] text-slate-400">PDF ↓</span>
        </a>
      </div>

      {/* Glowing Terminal Button */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playModalOpen();
          onOpenTerminal();
        }}
        className="group mt-3.5 flex w-full items-center justify-between rounded-xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/20 via-cyan-500/15 to-emerald-500/20 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-200 shadow-[0_0_24px_-4px_rgba(16,185,129,0.45)] transition hover:border-emerald-300/60 hover:from-emerald-500/30 hover:to-cyan-500/25 hover:text-white hover:shadow-[0_0_30px_-2px_rgba(6,182,212,0.55)]"
      >
        <span className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-300 transition-transform group-hover:scale-110" />
          <span>&gt;_ Terminal</span>
        </span>
        <kbd className="rounded border border-emerald-300/25 bg-slate-950/70 px-1.5 py-0.5 text-[10px] font-normal text-emerald-300/90">
          Ctrl+K
        </kbd>
      </button>
    </section>
  );
};
