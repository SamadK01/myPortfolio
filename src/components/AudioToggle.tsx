import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const AudioToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(soundEngine.getEnabled());

  useEffect(() => {
    return soundEngine.subscribe(setEnabled);
  }, []);

  const handleToggle = () => {
    void soundEngine.toggle();
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      title={enabled ? 'Mute ambient synth audio' : 'Enable ambient synth audio'}
      className={`fixed top-3.5 left-3.5 z-30 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] backdrop-blur-md transition ${
        enabled
          ? 'border-emerald-400/40 bg-emerald-950/70 text-emerald-200 shadow-[0_0_20px_-4px_rgba(16,185,129,0.5)]'
          : 'border-white/[0.08] bg-[#0b101c]/80 text-slate-300/90 hover:border-cyan-400/35 hover:text-white'
      }`}
    >
      {enabled ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>Ambient Audio</span>
          <span className="flex items-end gap-[2px]" aria-hidden="true">
            <span className="h-2 w-[2px] animate-pulse rounded-full bg-emerald-400" />
            <span className="h-3 w-[2px] animate-pulse rounded-full bg-cyan-400 [animation-delay:150ms]" />
            <span className="h-1.5 w-[2px] animate-pulse rounded-full bg-emerald-300 [animation-delay:300ms]" />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
          <span>Muted</span>
        </>
      )}
    </button>
  );
};
