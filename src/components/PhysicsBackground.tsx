import React, { useEffect, useRef, useState } from 'react';
import { SKILL_NODES, type SkillCategory, type SkillNodeMeta } from '../data/portfolio';
import { soundEngine, type AudioTelemetry } from '../utils/soundEngine';

interface SimNode extends SkillNodeMeta {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

interface SimEdge {
  sourceIdx: number;
  targetIdx: number;
}

interface DataPulse {
  edgeIdx: number;
  progress: number;
  speed: number;
  reverse: boolean;
}

interface ObstacleRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const CLUSTER_ANCHORS: Record<SkillCategory, { rx: number; ry: number }> = {
  mobile: { rx: 0.07, ry: 0.16 },
  offline: { rx: 0.93, ry: 0.16 },
  fullstack: { rx: 0.93, ry: 0.84 },
  devops: { rx: 0.07, ry: 0.84 },
};

const OPEN_CLUSTER_ANCHORS: Record<SkillCategory, { rx: number; ry: number }> = {
  mobile: { rx: 0.28, ry: 0.34 },
  offline: { rx: 0.72, ry: 0.34 },
  fullstack: { rx: 0.7, ry: 0.66 },
  devops: { rx: 0.3, ry: 0.66 },
};

interface PhysicsBackgroundProps {
  activeCategory?: SkillCategory | 'all';
  onActiveSkillChange?: (skill: SkillNodeMeta) => void;
}

export const PhysicsBackground: React.FC<PhysicsBackgroundProps> = ({
  activeCategory = 'all',
  onActiveSkillChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(soundEngine.getEnabled());
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    return soundEngine.subscribe(setAudioPlaying);
  }, []);

  const activeCategoryRef = useRef(activeCategory);
  activeCategoryRef.current = activeCategory;

  const onActiveSkillRef = useRef(onActiveSkillChange);
  onActiveSkillRef.current = onActiveSkillChange;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobile = width < 1024;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      isMobile = width < 1024;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const idToIdx = new Map<string, number>();
    const nodes: SimNode[] = SKILL_NODES.map((meta, idx) => {
      idToIdx.set(meta.id, idx);
      const anchor = CLUSTER_ANCHORS[meta.category];
      const angle = (idx * 2.39996) % (Math.PI * 2);
      const spread = isMobile ? 80 : 155;
      return {
        ...meta,
        x: anchor.rx * width + Math.cos(angle) * spread,
        y: anchor.ry * height + Math.sin(angle) * spread,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const edgeSet = new Set<string>();
    const edges: SimEdge[] = [];
    nodes.forEach((node, sourceIdx) => {
      node.connections.forEach((targetId) => {
        const targetIdx = idToIdx.get(targetId);
        if (targetIdx === undefined || targetIdx === sourceIdx) return;
        const key =
          sourceIdx < targetIdx ? `${sourceIdx}-${targetIdx}` : `${targetIdx}-${sourceIdx}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push({ sourceIdx, targetIdx });
        }
      });
    });

    const pulseCount = isMobile ? 14 : 30;
    const pulses: DataPulse[] = Array.from({ length: pulseCount }, (_, i) => ({
      edgeIdx: i % Math.max(1, edges.length),
      progress: Math.random(),
      speed: 0.004 + Math.random() * 0.005,
      reverse: Math.random() > 0.5,
    }));

    let obstacles: ObstacleRect[] = [];
    let isLowerOpenZone = false;
    const measureObstacles = () => {
      const elements = document.querySelectorAll<HTMLElement>('[data-physics-obstacle="true"]');
      const next: ObstacleRect[] = [];
      let visibleObstacleArea = 0;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < height) {
          next.push({
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
          });
          const visH = Math.min(rect.bottom, height) - Math.max(rect.top, 0);
          const visW = Math.min(rect.right, width) - Math.max(rect.left, 0);
          if (visH > 0 && visW > 0) visibleObstacleArea += visH * visW;
        }
      });
      obstacles = next;
      isLowerOpenZone = visibleObstacleArea < width * height * 0.18;
    };

    measureObstacles();
    const obstacleInterval = window.setInterval(measureObstacles, 260);
    const handleScroll = () => measureObstacles();
    const handleResize = () => {
      resizeCanvas();
      measureObstacles();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const mouse = { x: -9999, y: -9999, active: false };
    let dragIdx = -1;
    let hoveredIdx = -1;
    let autoSpotlightIdx = 0;
    let lastReportedIdx = -1;

    const emitSpotlight = (idx: number) => {
      if (idx >= 0 && idx < SKILL_NODES.length && idx !== lastReportedIdx) {
        lastReportedIdx = idx;
        onActiveSkillRef.current?.(SKILL_NODES[idx]);
      }
    };

    // Auto-cycle spotlight node every 3.4s when user isn't actively hovering/dragging a node
    const autoCycleId = window.setInterval(() => {
      if (hoveredIdx >= 0 || dragIdx >= 0) return;
      const cat = activeCategoryRef.current;
      const candidates = SKILL_NODES.map((n, i) => ({ n, i })).filter(
        ({ n }) => cat === 'all' || n.category === cat
      );
      if (candidates.length === 0) return;
      const pos = candidates.findIndex(({ i }) => i === autoSpotlightIdx);
      const next = candidates[(pos + 1) % candidates.length];
      autoSpotlightIdx = next.i;
      emitSpotlight(autoSpotlightIdx);
    }, 3400);

    const isOverForegroundUI = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      return Boolean(
        el.closest(
          '.glass-card, .glass-modal, button, a, input, [data-physics-obstacle="true"]'
        )
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = !isOverForegroundUI(e.target);

      if (dragIdx >= 0) {
        nodes[dragIdx].x = Math.max(40, Math.min(width - 40, e.clientX));
        nodes[dragIdx].y = Math.max(40, Math.min(height - 40, e.clientY));
        nodes[dragIdx].vx = 0;
        nodes[dragIdx].vy = 0;
        const panX = (e.clientX / Math.max(1, width)) * 2 - 1;
        soundEngine.triggerKineticSwell(panX, 0.72);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (isOverForegroundUI(e.target)) return;
      for (let i = 0; i < nodes.length; i++) {
        if (Math.hypot(nodes[i].x - e.clientX, nodes[i].y - e.clientY) < nodes[i].radius + 22) {
          dragIdx = i;
          autoSpotlightIdx = i;
          soundEngine.playClick(640, 0.03);
          emitSpotlight(i);
          break;
        }
      }
    };

    const handlePointerUp = () => {
      dragIdx = -1;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      dragIdx = -1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let time = 0;
    const audioRipples: Array<{ radius: number; alpha: number; color: string }> = [];
    let lastRippleMs = 0;

    const stepPhysics = (telemetry: AudioTelemetry) => {
      const musicMotionBoost = telemetry.active
        ? 1 + telemetry.bass * 0.42 + telemetry.mid * 0.28
        : 1;
      time += 0.016 * musicMotionBoost;
      const padding = 40;
      const anchorTable = isLowerOpenZone ? OPEN_CLUSTER_ANCHORS : CLUSTER_ANCHORS;

      // 1. Cluster attraction + ambient orbital drift
      for (let i = 0; i < nodes.length; i++) {
        if (i === dragIdx) continue;
        const n = nodes[i];
        const anchor = anchorTable[n.category];
        const breathOffset = telemetry.active ? telemetry.bass * 18 : 0;
        const spreadR =
          (isLowerOpenZone ? (isMobile ? 65 : 135) : isMobile ? 45 : 95) + breathOffset;
        const targetX = anchor.rx * width + Math.cos(time * 0.32 + n.phase) * spreadR;
        const targetY = anchor.ry * height + Math.sin(time * 0.26 + n.phase) * spreadR;

        n.vx += (targetX - n.x) * (isLowerOpenZone ? 0.0014 : 0.0005);
        n.vy += (targetY - n.y) * (isLowerOpenZone ? 0.0014 : 0.0005);

        const driftAmp = 0.009 * (telemetry.active ? 1 + telemetry.mid * 0.65 : 1);
        n.vx += Math.sin(time * 0.85 + n.phase) * driftAmp;
        n.vy += Math.cos(time * 0.78 + n.phase) * driftAmp;
      }

      // 2. Link spring forces
      const idealDist = isMobile ? 120 : isLowerOpenZone ? 165 : 180;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = nodes[edge.sourceIdx];
        const b = nodes[edge.targetIdx];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = (dist - idealDist) * 0.00042;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        if (edge.sourceIdx !== dragIdx) {
          a.vx += fx;
          a.vy += fy;
        }
        if (edge.targetIdx !== dragIdx) {
          b.vx -= fx;
          b.vy -= fy;
        }
      }

      // 3. Pairwise repulsion
      const minSep = isMobile ? 108 : 150;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < minSep * minSep && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const push = ((minSep - dist) / minSep) * 0.52;
            const fx = (dx / dist) * push;
            const fy = (dy / dist) * push;
            if (i !== dragIdx) {
              a.vx -= fx;
              a.vy -= fy;
            }
            if (j !== dragIdx) {
              b.vx += fx;
              b.vy += fy;
            }
          }
        }
      }

      // 4. Gentle mouse repulsion only when not directly hovering to inspect
      if (mouse.active && hoveredIdx < 0 && dragIdx < 0) {
        const repelRadius = 115;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 38) {
            const strength = ((repelRadius - dist) / repelRadius) * 0.22;
            n.vx += (dx / dist) * strength;
            n.vy += (dy / dist) * strength;
          }
        }
      }

      // 5. Integrate velocities + obstacle boundaries
      for (let i = 0; i < nodes.length; i++) {
        if (i === dragIdx) continue;
        const n = nodes[i];
        n.vx *= 0.96;
        n.vy *= 0.96;

        const speed = Math.hypot(n.vx, n.vy);
        if (speed > 3.1) {
          n.vx = (n.vx / speed) * 3.1;
          n.vy = (n.vy / speed) * 3.1;
        }

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < padding) {
          n.x = padding;
          n.vx = Math.abs(n.vx) * 0.75 + 0.15;
        } else if (n.x > width - padding) {
          n.x = width - padding;
          n.vx = -Math.abs(n.vx) * 0.75 - 0.15;
        }
        if (n.y < padding) {
          n.y = padding;
          n.vy = Math.abs(n.vy) * 0.75 + 0.15;
        } else if (n.y > height - padding) {
          n.y = height - padding;
          n.vy = -Math.abs(n.vy) * 0.75 - 0.15;
        }

        const cardMargin = n.radius + 24;
        if (!isMobile) {
          for (let c = 0; c < obstacles.length; c++) {
            const box = obstacles[c];
            const left = box.left - cardMargin;
            const right = box.right + cardMargin;
            const top = box.top - cardMargin;
            const bottom = box.bottom + cardMargin;
            const cushion = 24;

            if (
              n.x > left - cushion &&
              n.x < right + cushion &&
              n.y > top - cushion &&
              n.y < bottom + cushion
            ) {
              if (n.x > left && n.x < right && n.y > top && n.y < bottom) {
                const dLeft = n.x - left;
                const dRight = right - n.x;
                const dTop = n.y - top;
                const dBottom = bottom - n.y;
                const minD = Math.min(dLeft, dRight, dTop, dBottom);

                if (minD === dLeft) {
                  n.x = left;
                  n.vx = -Math.abs(n.vx) * 0.78 - 0.25;
                } else if (minD === dRight) {
                  n.x = right;
                  n.vx = Math.abs(n.vx) * 0.78 + 0.25;
                } else if (minD === dTop) {
                  n.y = top;
                  n.vy = -Math.abs(n.vy) * 0.78 - 0.25;
                } else {
                  n.y = bottom;
                  n.vy = Math.abs(n.vy) * 0.78 + 0.25;
                }
              } else {
                const cx = Math.max(left, Math.min(n.x, right));
                const cy = Math.max(top, Math.min(n.y, bottom));
                const dx = n.x - cx;
                const dy = n.y - cy;
                const dist = Math.hypot(dx, dy) || 1;
                if (dist < cushion) {
                  const force = ((cushion - dist) / cushion) * 0.14;
                  n.vx += (dx / dist) * force;
                  n.vy += (dy / dist) * force;
                }
              }
            }
          }
        }
      }

      // 5b. Hard position-based label collision solver
      const collideIterations = isMobile ? 2 : 3;
      for (let iter = 0; iter < collideIterations; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minLabelX = Math.max(
              isMobile ? 84 : 106,
              (a.label.length + b.label.length) * 3.4 + 28
            );
            const minLabelY = isMobile ? 38 : 48;
            if (Math.abs(dx) < minLabelX && Math.abs(dy) < minLabelY) {
              const overlapX = minLabelX - Math.abs(dx);
              const overlapY = minLabelY - Math.abs(dy);
              if (overlapX < overlapY) {
                const signX = dx >= 0 ? 1 : -1;
                const shift = overlapX * 0.28 * signX;
                if (i !== dragIdx) a.x = Math.max(padding, Math.min(width - padding, a.x - shift));
                if (j !== dragIdx) b.x = Math.max(padding, Math.min(width - padding, b.x + shift));
              } else {
                const signY = dy >= 0 ? 1 : -1;
                const shift = overlapY * 0.32 * signY;
                if (i !== dragIdx) a.y = Math.max(padding, Math.min(height - padding, a.y - shift));
                if (j !== dragIdx) b.y = Math.max(padding, Math.min(height - padding, b.y + shift));
              }
            }
          }
        }
      }

      // 6. Advance data pulses & emit stereo-panned cluster harmonic chime
      const pulseSpeedBoost = telemetry.active
        ? 1 + telemetry.mid * 1.15 + telemetry.beatTrigger * 0.85
        : 1;
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed * pulseSpeedBoost;
        if (p.progress >= 1) {
          const completedEdge = edges[p.edgeIdx];
          p.progress = 0;
          p.edgeIdx = Math.floor(Math.random() * edges.length);
          p.reverse = Math.random() > 0.5;
          if (i < 3 && completedEdge) {
            const targetNode = nodes[p.reverse ? completedEdge.sourceIdx : completedEdge.targetIdx];
            if (targetNode) {
              const panX = (targetNode.x / Math.max(1, width)) * 2 - 1;
              soundEngine.playDataPulsePing(p.edgeIdx, panX, targetNode.category);
            }
          }
        }
      }

      // 7. Feed smoothed physics kinetic energy back into the soundscape engine
      let totalSpeed = 0;
      for (let i = 0; i < nodes.length; i++) {
        totalSpeed += Math.hypot(nodes[i].vx, nodes[i].vy);
      }
      const avgSpeed = totalSpeed / Math.max(1, nodes.length);
      const kineticEnergy = Math.min(1, avgSpeed / 1.15);
      const mouseNormX = mouse.active ? (mouse.x / Math.max(1, width)) * 2 - 1 : 0;
      const focusIdx = hoveredIdx >= 0 ? hoveredIdx : autoSpotlightIdx;
      const effectiveCategory =
        activeCategoryRef.current !== 'all'
          ? activeCategoryRef.current
          : nodes[focusIdx]?.category ?? 'all';

      soundEngine.updatePhysicsTelemetry({
        kineticEnergy,
        mouseNormX,
        openZone: isLowerOpenZone,
        activeCategory: effectiveCategory,
      });
    };

    const drawHolographicGlobe = (telemetry: AudioTelemetry) => {
      const gx = isMobile ? width * 0.5 : isLowerOpenZone ? width * 0.5 : width * 0.32;
      const gy = isMobile ? height * 0.45 : height * 0.5;
      const baseRadius = Math.min(width, height) * (isMobile ? 0.37 : 0.4);
      const radius = telemetry.active
        ? baseRadius * (1 + telemetry.bass * 0.08 + telemetry.beatTrigger * 0.035)
        : baseRadius;
      const tilt = 0.32;
      const spin = time * (telemetry.active ? 0.22 : 0.15);

      ctx.save();

      const auraAlpha = telemetry.active ? 0.16 + telemetry.bass * 0.16 : 0.13;
      const aura = ctx.createRadialGradient(gx, gy, radius * 0.2, gx, gy, radius * 1.5);
      aura.addColorStop(0, `rgba(16, 185, 129, ${auraAlpha})`);
      aura.addColorStop(0.55, `rgba(6, 182, 212, ${auraAlpha * 0.55})`);
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(gx, gy, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Music-Reactive 360° Radial Audio Spectrum & Expanding Harmonic Ripples
      if (telemetry.active) {
        const nowMs = performance.now();
        if (telemetry.beatTrigger > 0.72 && nowMs - lastRippleMs > 420) {
          lastRippleMs = nowMs;
          audioRipples.push({
            radius: radius * 0.96,
            alpha: 0.58,
            color: audioRipples.length % 2 === 0 ? '16, 185, 129' : '6, 182, 212',
          });
        }

        // Update & draw expanding harmonic rings
        for (let r = audioRipples.length - 1; r >= 0; r--) {
          const wave = audioRipples[r];
          wave.radius += isMobile ? 2.4 : 3.2;
          wave.alpha *= 0.972;
          if (wave.alpha < 0.015) {
            audioRipples.splice(r, 1);
            continue;
          }
          ctx.save();
          ctx.strokeStyle = `rgba(${wave.color}, ${wave.alpha})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(gx, gy, wave.radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 360° radial frequency visualizer bars around globe perimeter
        const barCount = isMobile ? 48 : 72;
        const spectrum = soundEngine.getSpectrumBars(barCount);
        for (let b = 0; b < barCount; b++) {
          const angle = (b / barCount) * Math.PI * 2 + time * 0.18;
          const amp = spectrum[b] ?? 0;
          const barLen = 4 + amp * (isMobile ? 28 : 42);
          const x1 = gx + Math.cos(angle) * (radius + 6);
          const y1 = gy + Math.sin(angle) * (radius + 6);
          const x2 = gx + Math.cos(angle) * (radius + 6 + barLen);
          const y2 = gy + Math.sin(angle) * (radius + 6 + barLen);

          ctx.strokeStyle =
            b % 2 === 0
              ? `rgba(52, 211, 153, ${0.25 + amp * 0.65})`
              : `rgba(34, 211, 238, ${0.25 + amp * 0.65})`;
          ctx.lineWidth = isMobile ? 1.5 : 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      } else if (audioRipples.length > 0) {
        // Stop effect cleanly when audio is turned off
        audioRipples.length = 0;
      }

      const rimGrad = ctx.createLinearGradient(
        gx - radius,
        gy - radius,
        gx + radius,
        gy + radius
      );
      rimGrad.addColorStop(0, `rgba(16, 185, 129, ${telemetry.active ? 0.58 : 0.42})`);
      rimGrad.addColorStop(0.5, `rgba(6, 182, 212, ${telemetry.active ? 0.42 : 0.28})`);
      rimGrad.addColorStop(1, 'rgba(56, 189, 248, 0.16)');

      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = telemetry.active ? 1.8 : 1.4;
      ctx.beginPath();
      ctx.arc(gx, gy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Dashed orbital ring
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.26);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.24)';
      ctx.setLineDash([5, 9]);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.24, radius * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const latAngles = [-60, -30, 0, 30, 60];
      latAngles.forEach((deg) => {
        const lat = (deg * Math.PI) / 180;
        const rLat = Math.cos(lat) * radius;
        const yOffset = Math.sin(lat) * radius * Math.cos(tilt);
        ctx.strokeStyle =
          deg === 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(6, 182, 212, 0.15)';
        ctx.lineWidth = deg === 0 ? 1.2 : 0.85;
        ctx.beginPath();
        ctx.ellipse(gx, gy + yOffset, rLat, Math.abs(rLat * Math.sin(tilt)), 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      const meridianCount = 8;
      for (let m = 0; m < meridianCount; m++) {
        const lon = spin + (m * Math.PI) / meridianCount;
        ctx.strokeStyle = m % 2 === 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(6, 182, 212, 0.14)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        const steps = 40;
        for (let s = 0; s <= steps; s++) {
          const phi = (s / steps) * Math.PI * 2;
          const x3 = Math.cos(phi) * Math.sin(lon);
          const y3 = Math.sin(phi);
          const z3 = Math.cos(phi) * Math.cos(lon);

          const yt = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
          const zt = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);

          if (zt >= -0.15) {
            const px = gx + x3 * radius;
            const py = gy + yt * radius;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          } else {
            ctx.moveTo(
              gx + Math.cos(((s + 1) / steps) * Math.PI * 2) * Math.sin(lon) * radius,
              gy +
              (Math.sin(((s + 1) / steps) * Math.PI * 2) * Math.cos(tilt) -
                Math.cos(((s + 1) / steps) * Math.PI * 2) * Math.cos(lon) * Math.sin(tilt)) *
              radius
            );
          }
        }
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = (telemetry: AudioTelemetry) => {
      ctx.clearRect(0, 0, width, height);
      drawHolographicGlobe(telemetry);

      const catFilter = activeCategoryRef.current;
      const baseAlpha = isMobile ? 0.56 : 0.92;

      hoveredIdx = -1;
      if (mouse.active) {
        let bestDist = 40;
        for (let i = 0; i < nodes.length; i++) {
          const d = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
          if (d < bestDist) {
            bestDist = d;
            hoveredIdx = i;
          }
        }
      }

      if (hoveredIdx >= 0) {
        autoSpotlightIdx = hoveredIdx;
        emitSpotlight(hoveredIdx);
      }

      const activeSpotlightIdx = hoveredIdx >= 0 ? hoveredIdx : autoSpotlightIdx;

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = nodes[edge.sourceIdx];
        const b = nodes[edge.targetIdx];

        const isHighlighted =
          activeSpotlightIdx === edge.sourceIdx || activeSpotlightIdx === edge.targetIdx;
        const matchesFilter =
          catFilter === 'all' ||
          a.category === catFilter ||
          b.category === catFilter;

        const baseLineAlpha = matchesFilter
          ? isMobile
            ? 0.14
            : 0.25
          : 0.05;
        const alpha = isHighlighted
          ? 0.72 + (telemetry.active ? telemetry.mid * 0.22 : 0)
          : baseLineAlpha + (telemetry.active && matchesFilter ? telemetry.mid * 0.14 : 0);

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, a.color);
        grad.addColorStop(1, b.color);

        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHighlighted ? 1.85 : 1.05;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }

      // Draw glowing data pulses
      const pulseGlowRadius = telemetry.active ? 11 + telemetry.high * 6 : 11;
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const edge = edges[p.edgeIdx];
        if (!edge) continue;
        const a = nodes[edge.sourceIdx];
        const b = nodes[edge.targetIdx];
        const t = p.reverse ? 1 - p.progress : p.progress;
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;

        ctx.save();
        ctx.globalAlpha = isMobile ? 0.55 : 0.95;
        const glow = ctx.createRadialGradient(px, py, 0, px, py, pulseGlowRadius);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(0.35, t < 0.5 ? a.color : b.color);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, pulseGlowRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const isBehindObstacle = (x: number, y: number, pad = 10) => {
        for (let c = 0; c < obstacles.length; c++) {
          const box = obstacles[c];
          if (
            x > box.left - pad &&
            x < box.right + pad &&
            y > box.top - pad &&
            y < box.bottom + pad
          ) {
            return true;
          }
        }
        return false;
      };

      // Draw nodes & crisp labels (keep behind-card area calm & distraction-free)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const behindCard = isBehindObstacle(n.x, n.y, 12);
        const isSpotlight = i === activeSpotlightIdx && !behindCard;
        const matchesFilter = catFilter === 'all' || n.category === catFilter;
        const nodeAlpha = behindCard ? 0.14 : matchesFilter ? baseAlpha : 0.2;

        ctx.save();
        ctx.globalAlpha = isSpotlight ? 1 : nodeAlpha;

        // Pulsing ring on spotlight node
        if (isSpotlight) {
          const pulseR = n.radius * (1.8 + Math.sin(time * 4) * 0.35);
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        const haloRadius =
          n.radius *
          (isSpotlight ? 3.8 : 2.5) *
          (telemetry.active ? 1 + telemetry.mid * 0.45 : 1);
        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloRadius);
        halo.addColorStop(0, n.glowColor);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isSpotlight ? n.color : '#09101f';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isSpotlight ? 2.4 : 1.65;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * (isSpotlight ? 0.85 : 0.72), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (!isSpotlight) {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!behindCard && (!isMobile || isSpotlight || isLowerOpenZone)) {
          ctx.font = `${isSpotlight ? '600 12px' : '500 10.5px'} "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillStyle = isSpotlight ? '#ffffff' : 'rgba(226, 232, 240, 0.76)';
          ctx.fillText(n.label, n.x, n.y + n.radius + 13);
        }

        ctx.restore();
      }
    };

    const loop = () => {
      const telemetry = soundEngine.getAudioTelemetry();
      if (!pausedRef.current) {
        stepPhysics(telemetry);
      }
      draw(telemetry);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(obstacleInterval);
      window.clearInterval(autoCycleId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Ambient background glow gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050810]"
      >
        <div
          className={`absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full blur-[120px] transition-all duration-700 ${audioPlaying ? 'bg-emerald-500/[0.16] scale-110' : 'bg-emerald-500/[0.08]'
            }`}
        />
        <div
          className={`absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full blur-[130px] transition-all duration-700 ${audioPlaying ? 'bg-cyan-500/[0.14] scale-110' : 'bg-cyan-500/[0.07]'
            }`}
        />
        <div
          className={`absolute bottom-0 left-1/3 h-[460px] w-[460px] rounded-full blur-[130px] transition-all duration-700 ${audioPlaying ? 'bg-teal-500/[0.12]' : 'bg-indigo-500/[0.06]'
            }`}
        />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148, 163, 184, 0.24) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Interactive 60fps HTML5 Physics Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
      />

      {/* Bottom-left live simulation badge */}
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        title={paused ? 'Resume physics simulation' : 'Pause physics simulation'}
        className="fixed bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0b101c]/80 px-2.5 py-1.5 font-mono text-[10.5px] tracking-wide text-slate-300/90 backdrop-blur-md transition hover:border-emerald-400/35 hover:text-white sm:bottom-3.5 sm:left-3.5 sm:px-3 sm:text-[11px]"
      >
        <span
          className={`inline-block h-2 w-2 rounded-full ${paused
              ? 'bg-amber-400'
              : 'animate-pulse bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
            }`}
        />
        <span className="sm:hidden">{paused ? 'PAUSED' : 'LIVE'}</span>
        <span className="hidden sm:inline">
          {paused
            ? 'SIMULATION PAUSED · click to resume'
            : 'LIVE SIMULATION · interactive physics graph'}
        </span>
      </button>
    </>
  );
};
