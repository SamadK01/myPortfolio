import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const WAVE_BARS = [
  { delay: '0ms', duration: '720ms', height: '14px' },
  { delay: '140ms', duration: '580ms', height: '16px' },
  { delay: '280ms', duration: '820ms', height: '12px' },
  { delay: '90ms', duration: '640ms', height: '16px' },
  { delay: '220ms', duration: '760ms', height: '13px' },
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
      aria-label={enabled ? 'Mute ambient synth audio' : 'Enable ambient synth audio'}
      title={enabled ? 'Mute ambient audio' : 'Enable ambient audio'}
      className={`fixed top-4 right-4 z-30 inline-flex h-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
        enabled
          ? 'gap-2 border-emerald-400/45 bg-emerald-950/75 px-3.5 text-emerald-200 shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)]'
          : 'w-10 border-white/[0.1] bg-[#0a101d]/80 text-slate-300/90 hover:border-cyan-400/45 hover:text-white hover:shadow-[0_0_18px_-4px_rgba(6,182,212,0.45)]'
      }`}
    >
      {enabled ? (
        <>
          <Volume2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
            {WAVE_BARS.map((bar, idx) => (
              <span
                key={idx}
                className="eq-bar w-[2.5px] rounded-full bg-gradient-to-t from-emerald-400 to-cyan-300 shadow-[0_0_6px_rgba(52,211,153,0.75)]"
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
        <VolumeX className="h-4 w-4 text-slate-300" />
      )}
    </button>
  );
};
