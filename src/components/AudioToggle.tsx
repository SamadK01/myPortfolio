import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const WAVE_BARS = [
  { delay: '0ms', duration: '720ms', height: '14px' },
  { delay: '140ms', duration: '580ms', height: '16px' },
  { delay: '280ms', duration: '820ms', height: '13px' },
  { delay: '90ms', duration: '640ms', height: '16px' },
  { delay: '220ms', duration: '760ms', height: '12px' },
];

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
      className={`fixed top-3.5 right-3.5 z-30 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] backdrop-blur-xl transition ${
        enabled
          ? 'border-emerald-400/45 bg-emerald-950/75 text-emerald-200 shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)]'
          : 'border-white/[0.1] bg-[#0a101d]/80 text-slate-300/90 hover:border-cyan-400/40 hover:text-white'
      }`}
    >
      {enabled ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
          <span>Audio On</span>
          <span
            className="flex h-4 items-end gap-[2.5px]"
            aria-hidden="true"
          >
            {WAVE_BARS.map((bar, idx) => (
              <span
                key={idx}
                className="eq-bar w-[2.5px] rounded-full bg-gradient-to-t from-emerald-400 to-cyan-300 shadow-[0_0_6px_rgba(52,211,153,0.7)]"
                style={{
                  height: bar.height,
                  animationDelay: bar.delay,
                  animationDuration: bar.duration,
                }}
              />
            ))}
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-slate-400" />
          <span>Audio</span>
          <span className="flex h-3.5 items-end gap-[2.5px] opacity-40" aria-hidden="true">
            <span className="h-1 w-[2px] rounded-full bg-slate-400" />
            <span className="h-1.5 w-[2px] rounded-full bg-slate-400" />
            <span className="h-1 w-[2px] rounded-full bg-slate-400" />
            <span className="h-2 w-[2px] rounded-full bg-slate-400" />
          </span>
        </>
      )}
    </button>
  );
};
