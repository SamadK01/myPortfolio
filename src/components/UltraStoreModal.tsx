import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Gauge, Package, ShieldCheck, X } from 'lucide-react';
import { NPM_PACKAGES } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface UltraStoreModalProps {
  onClose: () => void;
}

const CODE_SNIPPET = `import { createUltraStore, useUltraStore } from 'react-native-ultrastore';

export const authStore = createUltraStore({
  id: 'secure-session',
  encryption: {
    algorithm: 'AES-256',
    key: process.env.MMKV_SECRET_KEY!,
  },
});

export function SessionBanner() {
  const [token, setToken] = useUltraStore<string | null>(
    authStore,
    'jwt_token',
    null
  );

  return token ? 'Authenticated (MMKV Sync)' : 'Guest';
}`;

export const UltraStoreModal: React.FC<UltraStoreModalProps> = ({ onClose }) => {
  const [copiedTarget, setCopiedTarget] = useState<'install' | 'code' | null>(null);
  const pkg = NPM_PACKAGES[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopy = async (text: string, target: 'install' | 'code') => {
    soundEngine.playClick(640, 0.03);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const input = document.createElement('textarea');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="react-native-ultrastore Benchmark & Usage"
        className="glass-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-emerald-300">
                <Package className="h-3 w-3" />
                <span>npm · {pkg.stars}</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-cyan-200">
                <ShieldCheck className="h-3 w-3" />
                <span>AES-256 · MMKV JSI</span>
              </span>
            </div>

            <h2 className="mt-2.5 font-mono text-xl font-bold tracking-tight text-white">
              {pkg.name}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{pkg.description}</p>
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

        {/* Visual Speed Comparison Bar */}
        <div className="mt-5 rounded-xl border border-white/[0.08] bg-slate-950/70 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
              <Gauge className="h-4 w-4" />
              <span>JSI Read/Write Benchmark (1,000 Key Ops)</span>
            </div>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-200">
              Up to 30x Faster
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {/* AsyncStorage */}
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">AsyncStorage (Async Bridge)</span>
                <span className="text-slate-400">Baseline (1x)</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-slate-600 to-slate-500" />
              </div>
            </div>

            {/* UltraStore MMKV */}
            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-emerald-300">
                  UltraStore MMKV (Synchronous JSI)
                </span>
                <span className="font-semibold text-cyan-300">30x Faster</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900">
                <div className="h-full w-[4%] min-w-[20px] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_14px_rgba(16,185,129,0.85)]" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {['Zero-bridge C++ JSI', 'AES-256 Encryption', 'Redux & Zustand Adapters'].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-slate-300"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>

        {/* TypeScript Usage Snippet */}
        <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#05080f]">
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-slate-950/80 px-3.5 py-2">
            <span className="font-mono text-[11px] text-slate-400">
              useUltraStore.ts · AES-256 + MMKV
            </span>
            <button
              type="button"
              onClick={() => handleCopy(CODE_SNIPPET, 'code')}
              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
            >
              {copiedTarget === 'code' ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy snippet</span>
                </>
              )}
            </button>
          </div>

          <pre className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed text-slate-200">
            <code>{CODE_SNIPPET}</code>
          </pre>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy(pkg.installCmd, 'install')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-emerald-400/40 hover:text-emerald-200"
            >
              {copiedTarget === 'install' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{pkg.installCmd}</span>
                </>
              )}
            </button>

            <a
              href={pkg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/20 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/30 hover:text-white"
            >
              <span>npm</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={pkg.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/30 hover:text-white"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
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
    </div>
  );
};
