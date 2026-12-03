// Native Web Audio API procedural ambient electronic music engine
// Features: 4-chord lush pad progression, Rhodes-style arpeggio plucks,
// stereo ping-pong delay reverb, and live AnalyserNode audio telemetry.

export interface AudioTelemetry {
  active: boolean;
  bass: number;
  mid: number;
  high: number;
  beatTrigger: number;
}

// Dm9 -> Bbmaj7 -> Fmaj7 -> C6/9 progression (frequencies in Hz)
const CHORD_PROGRESSION = [
  {
    bass: 73.42, // D2
    pad: [146.83, 220.0, 261.63, 329.63], // D3, A3, C4, E4
    arp: [293.66, 349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 349.23],
  },
  {
    bass: 58.27, // Bb1
    pad: [116.54, 174.61, 220.0, 293.66], // Bb2, F3, A3, D4
    arp: [233.08, 293.66, 349.23, 440.0, 587.33, 440.0, 349.23, 293.66],
  },
  {
    bass: 87.31, // F2
    pad: [174.61, 220.0, 261.63, 329.63], // F3, A3, C4, E4
    arp: [349.23, 440.0, 523.25, 659.25, 698.46, 659.25, 523.25, 440.0],
  },
  {
    bass: 65.41, // C2
    pad: [130.81, 196.0, 220.0, 293.66], // C3, G3, A3, D4
    arp: [261.63, 329.63, 392.0, 440.0, 587.33, 440.0, 392.0, 329.63],
  },
];

const PULSE_CHIME_NOTES = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBuffer: Uint8Array<ArrayBuffer> | null = null;

  private stepTimerId: number | null = null;
  private chordIndex = 0;
  private stepInChord = 0;
  private lastPulsePingMs = 0;
  private beatEnergy = 0;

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
    analyser.smoothingTimeConstant = 0.82;

    const musicBus = ctx.createGain();
    musicBus.gain.setValueAtTime(1.0, ctx.currentTime);

    // Warm stereo-like feedback delay network for spacious ambient reverb feel
    const delayA = ctx.createDelay(1.0);
    const delayB = ctx.createDelay(1.0);
    delayA.delayTime.setValueAtTime(0.36, ctx.currentTime);
    delayB.delayTime.setValueAtTime(0.54, ctx.currentTime);

    const feedbackA = ctx.createGain();
    const feedbackB = ctx.createGain();
    feedbackA.gain.setValueAtTime(0.38, ctx.currentTime);
    feedbackB.gain.setValueAtTime(0.32, ctx.currentTime);

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1600, ctx.currentTime);

    const delaySend = ctx.createGain();
    delaySend.gain.setValueAtTime(0.45, ctx.currentTime);

    delaySend.connect(delayA);
    delayA.connect(delayFilter);
    delayFilter.connect(feedbackA);
    feedbackA.connect(delayB);
    delayB.connect(feedbackB);
    feedbackB.connect(delayA);

    delayA.connect(musicBus);
    delayB.connect(musicBus);

    musicBus.connect(analyser);
    analyser.connect(master);
    master.connect(ctx.destination);

    this.masterGain = master;
    this.musicBus = musicBus;
    this.delaySend = delaySend;
    this.analyser = analyser;
    this.freqBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
  }

  private triggerChordPad(chord: (typeof CHORD_PROGRESSION)[number]) {
    if (!this.ctx || !this.musicBus || !this.delaySend) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const duration = 3.85;

    // Warm deep sub-bass swell
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(chord.bass, now);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.linearRampToValueAtTime(0.24, now + 0.55);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    bassOsc.connect(bassGain);
    bassGain.connect(this.musicBus);
    bassOsc.start(now);
    bassOsc.stop(now + duration + 0.1);

    // Lush layered chord pad voices through lowpass filter
    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(520, now);
    padFilter.frequency.linearRampToValueAtTime(1100, now + duration * 0.45);
    padFilter.frequency.linearRampToValueAtTime(480, now + duration);

    const padEnv = this.ctx.createGain();
    padEnv.gain.setValueAtTime(0.0001, now);
    padEnv.gain.linearRampToValueAtTime(0.11, now + 0.85);
    padEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    padFilter.connect(padEnv);
    padEnv.connect(this.musicBus);
    padEnv.connect(this.delaySend);

    chord.pad.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -5 : 5, now);
      osc.connect(padFilter);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    });

    this.beatEnergy = 1.0;
  }

  private triggerArpNote(freq: number, accent: boolean) {
    if (!this.ctx || !this.musicBus || !this.delaySend) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    // Soft electric-bell / Rhodes pluck timbre
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.18, now);
    hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    const peak = accent ? 0.085 : 0.055;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(env);
    harmonic.connect(hGain);
    hGain.connect(env);
    env.connect(this.musicBus);
    env.connect(this.delaySend);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.25);
    harmonic.stop(now + 1.25);

    if (accent) {
      this.beatEnergy = Math.max(this.beatEnergy, 0.72);
    }
  }

  private tickSequencer() {
    if (!this.isPlaying || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (this.ctx.state !== 'running') return;

    const chord = CHORD_PROGRESSION[this.chordIndex];

    if (this.stepInChord === 0) {
      this.triggerChordPad(chord);
    }

    const arpFreq = chord.arp[this.stepInChord % chord.arp.length];
    this.triggerArpNote(arpFreq, this.stepInChord % 4 === 0);

    this.stepInChord += 1;
    if (this.stepInChord >= 8) {
      this.stepInChord = 0;
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
    }
  }

  private startSequencer() {
    this.stopSequencer();
    this.chordIndex = 0;
    this.stepInChord = 0;
    this.tickSequencer();
    // 450ms per eighth-note step (~66/133 BPM cinematic ambient tempo)
    this.stepTimerId = window.setInterval(() => {
      if (this.isPlaying) {
        this.tickSequencer();
      }
    }, 450);
  }

  private stopSequencer() {
    if (this.stepTimerId !== null) {
      window.clearInterval(this.stepTimerId);
      this.stepTimerId = null;
    }
    this.beatEnergy = 0;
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
        this.masterGain.gain.linearRampToValueAtTime(0.32, now + 0.75);
      }
      this.startSequencer();
    } else {
      this.isPlaying = false;
      this.stopSequencer();
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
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
    const mid = Math.min(1, (midSum / (midEnd - bassEnd)) * 1.7);
    const high = Math.min(1, (highSum / Math.max(1, len - midEnd)) * 2.2);

    const beatTrigger = this.beatEnergy;
    this.beatEnergy *= 0.91;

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

  public playDataPulsePing(seedIdx = 0) {
    if (!this.isPlaying || !this.ctx || !this.delaySend || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastPulsePingMs < 1100) return;
    this.lastPulsePingMs = nowMs;

    const now = this.ctx.currentTime;
    const freq = PULSE_CHIME_NOTES[Math.abs(seedIdx) % PULSE_CHIME_NOTES.length];
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.015, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.delaySend);
    osc.start(now);
    osc.stop(now + 0.5);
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
    this.stopSequencer();
    this.delaySend?.disconnect();
    this.musicBus?.disconnect();
    this.analyser?.disconnect();
    this.masterGain?.disconnect();
  }
}

export const soundEngine = new AmbientSoundEngine();
