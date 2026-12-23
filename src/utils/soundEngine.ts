// Native Web Audio API Physics-Coupled Cyber-Ambient Soundscape
// Theme: Deep-space orbital synth pad + dynamic Moog-style lowpass filter +
// stereo-panned cluster harmonics driven directly by the live physics simulation.

import type { SkillCategory } from '../data/portfolio';

export interface AudioTelemetry {
  active: boolean;
  bass: number;
  mid: number;
  high: number;
  beatTrigger: number;
}

export interface PhysicsTelemetryInput {
  kineticEnergy: number; // 0..1 normalized average node speed
  mouseNormX: number; // -1..1 horizontal pointer position
  openZone: boolean; // true when scrolled into open constellation space
  activeCategory: SkillCategory | 'all';
}

interface HarmonicPalette {
  sub: number;
  pad: number[];
  shimmer: number[];
  pulseScale: number[];
}

// Space-ambient modal palettes aligned to each tech cluster
const CLUSTER_PALETTES: Record<SkillCategory | 'all', HarmonicPalette> = {
  all: {
    // D Dorian / Cosmic Open (D1, D2, A2, E3, F3, A3)
    sub: 73.42, // D2
    pad: [146.83, 220.0, 261.63, 329.63], // D3, A3, C4, E4
    shimmer: [440.0, 523.25, 659.25], // A4, C5, E5
    pulseScale: [293.66, 329.63, 440.0, 523.25, 659.25, 880.0],
  },
  mobile: {
    // D Dorian Emerald (D2, A2, F3, C4, E4)
    sub: 73.42,
    pad: [146.83, 220.0, 293.66, 349.23],
    shimmer: [440.0, 587.33, 659.25],
    pulseScale: [293.66, 349.23, 440.0, 587.33, 659.25, 783.99],
  },
  offline: {
    // F Lydian Cyan (F2, C3, G3, A3, E4)
    sub: 87.31,
    pad: [174.61, 261.63, 329.63, 392.0],
    shimmer: [440.0, 523.25, 698.46],
    pulseScale: [349.23, 392.0, 440.0, 523.25, 698.46, 783.99],
  },
  fullstack: {
    // C Maj9 Sky (C2, G2, D3, E3, B3)
    sub: 65.41,
    pad: [130.81, 196.0, 246.94, 293.66],
    shimmer: [392.0, 493.88, 587.33],
    pulseScale: [261.63, 293.66, 392.0, 493.88, 587.33, 783.99],
  },
  devops: {
    // A Minor9 Violet (A1, E2, B2, C3, G3)
    sub: 55.0,
    pad: [110.0, 164.81, 246.94, 293.66],
    shimmer: [392.0, 493.88, 659.25],
    pulseScale: [220.0, 293.66, 392.0, 493.88, 659.25, 880.0],
  },
};

const ORBITAL_CYCLE: Array<SkillCategory | 'all'> = [
  'all',
  'offline',
  'fullstack',
  'devops',
];

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuffer: Uint8Array<ArrayBuffer> | null = null;

  // Continuous physics-coupled drone & orbital pad nodes
  private droneOscSub: OscillatorNode | null = null;
  private droneOscPadA: OscillatorNode | null = null;
  private droneOscPadB: OscillatorNode | null = null;
  private droneOscFifth: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private dronePanner: StereoPannerNode | null = null;
  private droneGain: GainNode | null = null;
  private shimmerGain: GainNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  private stepTimerId: number | null = null;
  private cycleIdx = 0;
  private swellStep = 0;
  private lastPulsePingMs = 0;
  private lastDragSwellMs = 0;
  private beatEnergy = 0;

  private currentKinetic = 0.15;
  private currentPan = 0;
  private currentOpenZone = false;
  private currentCategory: SkillCategory | 'all' = 'all';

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

  private setupAudioGraph(ctx: AudioContext) {
    if (this.masterGain) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.85;

    const musicBus = ctx.createGain();
    musicBus.gain.setValueAtTime(1.0, ctx.currentTime);

    // Wide stereo ping-pong ambient space delay for deep orbital tail
    const delayA = ctx.createDelay(1.5);
    const delayB = ctx.createDelay(1.5);
    delayA.delayTime.setValueAtTime(0.42, ctx.currentTime);
    delayB.delayTime.setValueAtTime(0.63, ctx.currentTime);

    const feedbackA = ctx.createGain();
    const feedbackB = ctx.createGain();
    feedbackA.gain.setValueAtTime(0.42, ctx.currentTime);
    feedbackB.gain.setValueAtTime(0.36, ctx.currentTime);

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1350, ctx.currentTime);

    const delayPanL = ctx.createStereoPanner();
    const delayPanR = ctx.createStereoPanner();
    delayPanL.pan.setValueAtTime(-0.55, ctx.currentTime);
    delayPanR.pan.setValueAtTime(0.55, ctx.currentTime);

    const delaySend = ctx.createGain();
    delaySend.gain.setValueAtTime(0.52, ctx.currentTime);

    delaySend.connect(delayA);
    delayA.connect(delayFilter);
    delayFilter.connect(feedbackA);
    feedbackA.connect(delayB);
    delayB.connect(feedbackB);
    feedbackB.connect(delayA);

    delayA.connect(delayPanL);
    delayB.connect(delayPanR);
    delayPanL.connect(musicBus);
    delayPanR.connect(musicBus);

    // Continuous Deep-Space Orbital Drone + LFO Resonant Filter
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(340, ctx.currentTime);
    droneFilter.Q.setValueAtTime(2.6, ctx.currentTime);

    const dronePanner = ctx.createStereoPanner();
    dronePanner.pan.setValueAtTime(0, ctx.currentTime);

    const droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0.24, ctx.currentTime);

    const shimmerGain = ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.055, ctx.currentTime);

    const palette = CLUSTER_PALETTES.all;
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(palette.sub, ctx.currentTime);

    const padA = ctx.createOscillator();
    padA.type = 'sawtooth';
    padA.frequency.setValueAtTime(palette.pad[0], ctx.currentTime);
    padA.detune.setValueAtTime(-7, ctx.currentTime);

    const padB = ctx.createOscillator();
    padB.type = 'sawtooth';
    padB.frequency.setValueAtTime(palette.pad[0] * 1.5, ctx.currentTime); // warm 5th
    padB.detune.setValueAtTime(7, ctx.currentTime);

    const fifthOsc = ctx.createOscillator();
    fifthOsc.type = 'triangle';
    fifthOsc.frequency.setValueAtTime(palette.pad[3], ctx.currentTime);

    // Slow breathing LFO modulating the orbital filter cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(110, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.45, ctx.currentTime);
    subOsc.connect(subGain);
    subGain.connect(musicBus);

    padA.connect(droneFilter);
    padB.connect(droneFilter);
    fifthOsc.connect(shimmerGain);
    shimmerGain.connect(droneFilter);

    droneFilter.connect(droneGain);
    droneGain.connect(dronePanner);
    dronePanner.connect(musicBus);
    dronePanner.connect(delaySend);

    musicBus.connect(analyser);
    analyser.connect(master);
    master.connect(ctx.destination);

    subOsc.start();
    padA.start();
    padB.start();
    fifthOsc.start();
    lfo.start();

    this.masterGain = master;
    this.musicBus = musicBus;
    this.delaySend = delaySend;
    this.analyser = analyser;
    this.freqBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    this.droneOscSub = subOsc;
    this.droneOscPadA = padA;
    this.droneOscPadB = padB;
    this.droneOscFifth = fifthOsc;
    this.droneFilter = droneFilter;
    this.dronePanner = dronePanner;
    this.droneGain = droneGain;
    this.shimmerGain = shimmerGain;
    this.lfoOsc = lfo;
    this.lfoGain = lfoGain;
  }

  private getEffectivePalette(): HarmonicPalette {
    if (this.currentCategory !== 'all') {
      return CLUSTER_PALETTES[this.currentCategory];
    }
    return CLUSTER_PALETTES[ORBITAL_CYCLE[this.cycleIdx % ORBITAL_CYCLE.length]];
  }

  // Trigger a warm, evolving ambient pad bloom (slow 4s cinema swell, never harsh)
  private triggerOrbitalBloom(palette: HarmonicPalette) {
    if (!this.ctx || !this.musicBus || !this.delaySend) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const duration = 4.4;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const startCut = 340 + this.currentKinetic * 380;
    const peakCut = Math.min(1850, 720 + this.currentKinetic * 760 + (this.currentOpenZone ? 320 : 0));
    filter.frequency.setValueAtTime(startCut, now);
    filter.frequency.linearRampToValueAtTime(peakCut, now + duration * 0.42);
    filter.frequency.linearRampToValueAtTime(startCut, now + duration);
    filter.Q.setValueAtTime(1.6, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.085, now + 1.25);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(env);
    env.connect(this.musicBus);
    env.connect(this.delaySend);

    palette.pad.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.12);
    });

    this.beatEnergy = 0.92;
  }

  // Soft spatial shimmer note synced with orbit phase & kinetic speed
  private triggerOrbitalShimmer(freq: number, pan = 0, intensity = 0.042) {
    if (!this.ctx || !this.musicBus || !this.delaySend) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const panner = this.ctx.createStereoPanner();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900 + this.currentKinetic * 1200, now);

    panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, pan)), now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(intensity, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

    osc.connect(filter);
    filter.connect(env);
    env.connect(panner);
    panner.connect(this.delaySend);
    panner.connect(this.musicBus);

    osc.start(now);
    osc.stop(now + 2.3);
  }

  private tickSoundscape() {
    if (!this.isPlaying || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.ctx.state !== 'running') return;

    const palette = this.getEffectivePalette();

    if (this.swellStep === 0) {
      this.triggerOrbitalBloom(palette);
    }

    // Subtle evolving harmonic sparkle every ~1.4s, modulated by background motion
    const shimmerFreq = palette.shimmer[this.swellStep % palette.shimmer.length];
    const shimmerPan = Math.sin(this.swellStep * 1.15) * 0.5 + this.currentPan * 0.35;
    const energyGain = 0.024 + this.currentKinetic * 0.028 + (this.currentOpenZone ? 0.012 : 0);
    this.triggerOrbitalShimmer(shimmerFreq, shimmerPan, energyGain);

    this.swellStep += 1;
    if (this.swellStep >= 4) {
      this.swellStep = 0;
      this.cycleIdx = (this.cycleIdx + 1) % ORBITAL_CYCLE.length;
    }
  }

  private startSoundscape() {
    this.stopSoundscape();
    this.cycleIdx = 0;
    this.swellStep = 0;
    this.tickSoundscape();
    // Slow 1.4s cinematic step (4 steps = 5.6s per harmonic orbit)
    this.stepTimerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.tickSoundscape();
      }
    }, 1400);
  }

  private stopSoundscape() {
    if (this.stepTimerId !== null) {
      window.clearInterval(this.stepTimerId);
      this.stepTimerId = null;
    }
    this.beatEnergy = 0;
  }

  // Real-time hook called by PhysicsBackground as nodes drift, bounce, scatter, or scroll
  public updatePhysicsTelemetry(input: PhysicsTelemetryInput) {
    // Exponential smoothing so filter sweeps sound silky rather than jittery
    this.currentKinetic += (Math.max(0, Math.min(1, input.kineticEnergy)) - this.currentKinetic) * 0.14;
    this.currentPan += (Math.max(-1, Math.min(1, input.mouseNormX)) - this.currentPan) * 0.12;
    this.currentOpenZone = input.openZone;
    this.currentCategory = input.activeCategory;

    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const palette = this.getEffectivePalette();

    // Retune drone smoothly to match active cluster / orbital chord
    if (this.droneOscSub && this.droneOscPadA && this.droneOscPadB && this.droneOscFifth) {
      this.droneOscSub.frequency.setTargetAtTime(palette.sub, now, 0.55);
      this.droneOscPadA.frequency.setTargetAtTime(palette.pad[0], now, 0.55);
      this.droneOscPadB.frequency.setTargetAtTime(palette.pad[0] * 1.5, now, 0.55);
      this.droneOscFifth.frequency.setTargetAtTime(palette.pad[3], now, 0.55);
    }

    // Filter cutoff, resonance & LFO depth track live node kinetic speed + open constellation space
    if (this.droneFilter) {
      const targetCutoff =
        260 + this.currentKinetic * 980 + (this.currentOpenZone ? 240 : 0);
      const targetQ = 1.8 + this.currentKinetic * 2.4;
      this.droneFilter.frequency.setTargetAtTime(targetCutoff, now, 0.18);
      this.droneFilter.Q.setTargetAtTime(targetQ, now, 0.2);
    }

    if (this.lfoOsc && this.lfoGain) {
      this.lfoOsc.frequency.setTargetAtTime(0.12 + this.currentKinetic * 0.35, now, 0.3);
      this.lfoGain.gain.setTargetAtTime(85 + this.currentKinetic * 140, now, 0.25);
    }

    if (this.dronePanner) {
      this.dronePanner.pan.setTargetAtTime(this.currentPan * 0.35, now, 0.15);
    }

    if (this.shimmerGain) {
      const targetShimmer =
        0.04 + this.currentKinetic * 0.065 + (this.currentOpenZone ? 0.045 : 0);
      this.shimmerGain.gain.setTargetAtTime(targetShimmer, now, 0.25);
    }

    if (this.droneGain) {
      this.droneGain.gain.setTargetAtTime(0.2 + this.currentKinetic * 0.1, now, 0.2);
    }
  }

  // Triggered when user grabs or rapidly scatters physics nodes
  public triggerKineticSwell(pan = 0, intensity = 0.5) {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastDragSwellMs < 360) return;
    this.lastDragSwellMs = nowMs;

    const palette = this.getEffectivePalette();
    const note = palette.shimmer[Math.floor(Math.random() * palette.shimmer.length)];
    this.triggerOrbitalShimmer(note, pan, 0.025 + Math.min(1, intensity) * 0.03);
    this.beatEnergy = Math.max(this.beatEnergy, 0.65);
  }

  public async toggle(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.setupAudioGraph(ctx);
    const now = ctx.currentTime;

    if (!this.isPlaying) {
      this.isPlaying = true;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.linearRampToValueAtTime(0.36, now + 0.9);
      }
      this.startSoundscape();
    } else {
      this.isPlaying = false;
      this.stopSoundscape();
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      }
    }

    this.notify();
    return this.isPlaying;
  }

  public getEnabled(): boolean {
    return this.isPlaying;
  }

  public getAudioTelemetry(): AudioTelemetry {
    if (!this.isPlaying || !this.analyser || !this.freqBuffer) {
      this.beatEnergy *= 0.85;
      return { active: false, bass: 0, mid: 0, high: 0, beatTrigger: 0 };
    }

    this.analyser.getByteFrequencyData(this.freqBuffer);
    const len = this.freqBuffer.length;
    let bassSum = 0;
    let midSum = 0;
    let highSum = 0;

    const bassEnd = Math.max(1, Math.floor(len * 0.16));
    const midEnd = Math.max(bassEnd + 1, Math.floor(len * 0.55));

    for (let i = 0; i < len; i++) {
      const val = this.freqBuffer[i] / 255;
      if (i < bassEnd) bassSum += val;
      else if (i < midEnd) midSum += val;
      else highSum += val;
    }

    const bass = Math.min(1, (bassSum / bassEnd) * 1.45);
    const mid = Math.min(1, (midSum / (midEnd - bassEnd)) * 1.75);
    const high = Math.min(1, (highSum / Math.max(1, len - midEnd)) * 2.2);

    const beatTrigger = this.beatEnergy;
    this.beatEnergy *= 0.92;

    return { active: true, bass, mid, high, beatTrigger };
  }

  public getSpectrumBars(count: number): number[] {
    if (!this.isPlaying || !this.analyser || !this.freqBuffer) {
      return new Array(count).fill(0);
    }
    this.analyser.getByteFrequencyData(this.freqBuffer);
    const bars: number[] = [];
    const usable = Math.max(1, Math.floor(this.freqBuffer.length * 0.65));
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * usable);
      bars.push(Math.min(1, (this.freqBuffer[idx] / 255) * 1.4));
    }
    return bars;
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

  // Spatial stereo-panned orbital ping triggered when a data pulse completes across the physics graph
  public playDataPulsePing(seedIdx = 0, panX = 0, category: SkillCategory | 'all' = 'all') {
    if (!this.isPlaying || !this.ctx || !this.delaySend || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastPulsePingMs < 780) return;
    this.lastPulsePingMs = nowMs;

    const palette = CLUSTER_PALETTES[category] ?? CLUSTER_PALETTES.all;
    const freq = palette.pulseScale[Math.abs(seedIdx) % palette.pulseScale.length];

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const panner = this.ctx.createStereoPanner();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, panX)), now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.018, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(this.delaySend);
    if (this.musicBus) {
      panner.connect(this.musicBus);
    }

    osc.start(now);
    osc.stop(now + 0.8);
  }

  public playClick(freq = 540, volume = 0.028) {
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
    this.playClick(760 + Math.random() * 140, 0.016);
  }

  public playModalOpen() {
    if (!this.isPlaying) return;
    this.playClick(440, 0.026);
    window.setTimeout(() => this.playClick(659.25, 0.022), 50);
  }

  public dispose() {
    this.stopSoundscape();
    this.droneOscSub?.stop();
    this.droneOscPadA?.stop();
    this.droneOscPadB?.stop();
    this.droneOscFifth?.stop();
    this.lfoOsc?.stop();
    this.delaySend?.disconnect();
    this.musicBus?.disconnect();
    this.analyser?.disconnect();
    this.masterGain?.disconnect();
  }
}

export const soundEngine = new AmbientSoundEngine();
