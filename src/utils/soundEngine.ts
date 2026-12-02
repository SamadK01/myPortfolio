// Native Web Audio API continuous ambient deep-space synth + pulse-synced chimes
// Zero external MP3s or audio files required.

const SHIMMER_NOTES = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
const PULSE_CHIME_NOTES = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private oscNodes: OscillatorNode[] = [];
  private lfoNode: OscillatorNode | null = null;
  private loopTimerId: number | null = null;
  private stepIndex = 0;
  private lastPulsePingMs = 0;
  private isPlaying = false;
  private listeners = new Set<(playing: boolean) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private startPadGraph(ctx: AudioContext) {
    if (this.masterGain && this.oscNodes.length > 0) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(1.0, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.Q.setValueAtTime(0.9, ctx.currentTime);

    // Slow breathing LFO modulating filter cutoff smoothly between 420Hz and 940Hz
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
    lfoGain.gain.setValueAtTime(260, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Continuous warm deep-space Dmaj9 / Em11 harmonic synth pad
    const voices: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 73.42, type: 'sine', gain: 0.24, detune: -3 },
      { freq: 146.83, type: 'triangle', gain: 0.14, detune: 4 },
      { freq: 220.0, type: 'sine', gain: 0.14, detune: -5 },
      { freq: 277.18, type: 'sine', gain: 0.08, detune: 6 },
      { freq: 329.63, type: 'sine', gain: 0.09, detune: -4 },
    ];

    voices.forEach((v) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, ctx.currentTime);
      osc.detune.setValueAtTime(v.detune, ctx.currentTime);
      vGain.gain.setValueAtTime(v.gain, ctx.currentTime);
      osc.connect(vGain);
      vGain.connect(filter);
      osc.start();
      this.oscNodes.push(osc);
    });

    filter.connect(padGain);
    padGain.connect(master);
    master.connect(ctx.destination);

    this.masterGain = master;
    this.padGain = padGain;
    this.filterNode = filter;
    this.lfoNode = lfo;
  }

  private playAmbientShimmer() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const freq = SHIMMER_NOTES[this.stepIndex % SHIMMER_NOTES.length];
    this.stepIndex = (this.stepIndex + 2) % SHIMMER_NOTES.length;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.detune.setValueAtTime((Math.random() - 0.5) * 6, now);

    // Gentle swell in and slow tail fade over 2.6s for continuous ambient motion
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.045, now + 0.65);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 2.8);
  }

  private startLoopScheduler() {
    this.stopLoopScheduler();
    // Play immediate gentle swell, then loop indefinitely every 2.2 seconds
    this.playAmbientShimmer();
    this.loopTimerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.playAmbientShimmer();
      }
    }, 2200);
  }

  private stopLoopScheduler() {
    if (this.loopTimerId !== null) {
      window.clearInterval(this.loopTimerId);
      this.loopTimerId = null;
    }
  }

  public async toggle(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.startPadGraph(ctx);
    const now = ctx.currentTime;

    if (!this.isPlaying) {
      this.isPlaying = true;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.linearRampToValueAtTime(0.14, now + 0.85);
      }
      this.startLoopScheduler();
      this.playClick(660, 0.04);
    } else {
      this.isPlaying = false;
      this.stopLoopScheduler();
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      }
    }

    this.notify();
    return this.isPlaying;
  }

  public getEnabled(): boolean {
    return this.isPlaying;
  }

  public subscribe(fn: (playing: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  // Synchronized soft harmonic ping triggered when physics data pulses arrive at nodes
  public playDataPulsePing(seedIdx = 0) {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastPulsePingMs < 950) return;
    this.lastPulsePingMs = nowMs;

    const now = this.ctx.currentTime;
    const freq = PULSE_CHIME_NOTES[Math.abs(seedIdx) % PULSE_CHIME_NOTES.length];
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.004, now + 0.35);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.016, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  public playClick(freq = 540, volume = 0.032) {
    if (!this.isPlaying) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + 0.045);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playKeyTick() {
    if (!this.isPlaying) return;
    this.playClick(760 + Math.random() * 140, 0.018);
  }

  public playModalOpen() {
    if (!this.isPlaying) return;
    this.playClick(520, 0.03);
    window.setTimeout(() => this.playClick(780, 0.024), 45);
  }

  public dispose() {
    this.stopLoopScheduler();
    this.oscNodes.forEach((o) => {
      try {
        o.stop();
      } catch {
        // Ignore already stopped
      }
    });
    this.oscNodes = [];
    if (this.lfoNode) {
      try {
        this.lfoNode.stop();
      } catch {
        // Ignore
      }
    }
    this.filterNode?.disconnect();
    this.padGain?.disconnect();
    this.masterGain?.disconnect();
  }
}

export const soundEngine = new AmbientSoundEngine();
