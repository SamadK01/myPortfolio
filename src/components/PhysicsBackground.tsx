import React, { useEffect, useRef, useState } from 'react';
import { SKILL_NODES, type SkillCategory, type SkillNodeMeta } from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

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
  mobile: { rx: 0.16, ry: 0.24 },
  offline: { rx: 0.84, ry: 0.22 },
  fullstack: { rx: 0.84, ry: 0.78 },
  devops: { rx: 0.16, ry: 0.78 },
};

export const PhysicsBackground: React.FC<{
  activeCategory?: SkillCategory | 'all';
}> = ({ activeCategory = 'all' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const activeCategoryRef = useRef(activeCategory);
  activeCategoryRef.current = activeCategory;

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

    // Build nodes positioned near cluster anchors along screen perimeter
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

    // Build unique undirected edges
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

    // Data pulses along edges
    const pulseCount = isMobile ? 10 : 24;
    const pulses: DataPulse[] = Array.from({ length: pulseCount }, (_, i) => ({
      edgeIdx: i % Math.max(1, edges.length),
      progress: Math.random(),
      speed: 0.0035 + Math.random() * 0.0045,
      reverse: Math.random() > 0.5,
    }));

    // Track obstacle bounding boxes from foreground cards
    let obstacles: ObstacleRect[] = [];
    const measureObstacles = () => {
      const elements = document.querySelectorAll<HTMLElement>('[data-physics-obstacle="true"]');
      const next: ObstacleRect[] = [];
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          next.push({
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
          });
        }
      });
      obstacles = next;
    };

    measureObstacles();
    const obstacleInterval = window.setInterval(measureObstacles, 350);
    window.addEventListener('scroll', measureObstacles, { passive: true });
    window.addEventListener('resize', () => {
      resizeCanvas();
      measureObstacles();
    });

    const mouse = { x: -9999, y: -9999, active: false };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let time = 0;

    const stepPhysics = () => {
      time += 0.016;
      const padding = 36;

      // 1. Cluster attraction + ambient drift
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const anchor = CLUSTER_ANCHORS[n.category];
        const targetX = anchor.rx * width + Math.cos(time * 0.35 + n.phase) * (isMobile ? 35 : 85);
        const targetY = anchor.ry * height + Math.sin(time * 0.28 + n.phase) * (isMobile ? 45 : 85);

        n.vx += (targetX - n.x) * 0.00045;
        n.vy += (targetY - n.y) * 0.00045;

        // Subtle organic float
        n.vx += Math.sin(time * 0.9 + n.phase) * 0.008;
        n.vy += Math.cos(time * 0.8 + n.phase) * 0.008;
      }

      // 2. Link spring forces
      const idealDist = isMobile ? 120 : 175;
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
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }

      // 3. Negative many-body repulsion + position-based forceCollide relaxation
      const minSep = isMobile ? 108 : 152;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;

          // Long-range charge repulsion
          if (distSq < minSep * minSep && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const push = ((minSep - dist) / minSep) * 0.55;
            const fx = (dx / dist) * push;
            const fy = (dy / dist) * push;
            a.vx -= fx;
            a.vy -= fy;
            b.vx += fx;
            b.vy += fy;
          }
        }
      }

      // 4. Mouse hover repulsion
      if (mouse.active) {
        const repelRadius = 150;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 0.1) {
            const strength = ((repelRadius - dist) / repelRadius) * 0.55;
            n.vx += (dx / dist) * strength;
            n.vy += (dy / dist) * strength;
          }
        }
      }

      // 5. Integrate velocities + obstacle collisions + viewport bounds
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.vx *= 0.965;
        n.vy *= 0.965;

        // Clamp max speed
        const speed = Math.hypot(n.vx, n.vy);
        if (speed > 3.2) {
          n.vx = (n.vx / speed) * 3.2;
          n.vy = (n.vy / speed) * 3.2;
        }

        n.x += n.vx;
        n.y += n.vy;

        // Viewport elastic bounce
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

        // Foreground glass card collision boundaries (only enforce strongly on desktop/tablet
        // where open margins exist; on narrow mobile screens apply soft edge deflection)
        const cardMargin = isMobile ? 6 : n.radius + 14;
        if (!isMobile) {
          for (let c = 0; c < obstacles.length; c++) {
            const box = obstacles[c];
            const left = box.left - cardMargin;
            const right = box.right + cardMargin;
            const top = box.top - cardMargin;
            const bottom = box.bottom + cardMargin;

            // Soft exterior repulsion cushion (within 18px of padded box)
            const cushion = 18;
            if (
              n.x > left - cushion &&
              n.x < right + cushion &&
              n.y > top - cushion &&
              n.y < bottom + cushion
            ) {
              if (n.x > left && n.x < right && n.y > top && n.y < bottom) {
                // Inside obstacle: push out along nearest edge & reflect velocity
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
                // In cushion zone: gentle outward nudge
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

      // 5b. Position-based forceCollide relaxation so skill labels never touch or overlap
      const collideIterations = isMobile ? 2 : 3;
      for (let iter = 0; iter < collideIterations; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minLabelX = Math.max(
              isMobile ? 84 : 104,
              (a.label.length + b.label.length) * 3.4 + 28
            );
            const minLabelY = isMobile ? 38 : 48;
            if (Math.abs(dx) < minLabelX && Math.abs(dy) < minLabelY) {
              const overlapX = minLabelX - Math.abs(dx);
              const overlapY = minLabelY - Math.abs(dy);
              if (overlapX < overlapY) {
                const signX = dx >= 0 ? 1 : -1;
                const shift = overlapX * 0.28 * signX;
                a.x = Math.max(padding, Math.min(width - padding, a.x - shift));
                b.x = Math.max(padding, Math.min(width - padding, b.x + shift));
              } else {
                const signY = dy >= 0 ? 1 : -1;
                const shift = overlapY * 0.32 * signY;
                a.y = Math.max(padding, Math.min(height - padding, a.y - shift));
                b.y = Math.max(padding, Math.min(height - padding, b.y + shift));
              }
            }
          }
        }
      }

      // 6. Advance data pulses & emit subtle synchronized harmonic chime
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          p.progress = 0;
          p.edgeIdx = Math.floor(Math.random() * edges.length);
          p.reverse = Math.random() > 0.5;
          if (i === 0) {
            soundEngine.playDataPulsePing(p.edgeIdx);
          }
        }
      }
    };

    const drawHolographicGlobe = () => {
      const gx = isMobile ? width * 0.5 : width * 0.31;
      const gy = isMobile ? height * 0.42 : height * 0.52;
      const radius = Math.min(width, height) * (isMobile ? 0.36 : 0.38);
      const tilt = 0.32;
      const spin = time * 0.14;

      ctx.save();

      // Soft emerald/cyan atmospheric aura behind globe
      const aura = ctx.createRadialGradient(gx, gy, radius * 0.25, gx, gy, radius * 1.35);
      aura.addColorStop(0, 'rgba(16, 185, 129, 0.08)');
      aura.addColorStop(0.55, 'rgba(6, 182, 212, 0.045)');
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(gx, gy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Outer glowing rim
      const rimGrad = ctx.createLinearGradient(
        gx - radius,
        gy - radius,
        gx + radius,
        gy + radius
      );
      rimGrad.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
      rimGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.18)');
      rimGrad.addColorStop(1, 'rgba(56, 189, 248, 0.08)');

      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(gx, gy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Outer dashed orbital ring
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.26);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.16)';
      ctx.setLineDash([4, 8]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.22, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Latitude parallels
      const latAngles = [-60, -30, 0, 30, 60];
      latAngles.forEach((deg) => {
        const lat = (deg * Math.PI) / 180;
        const rLat = Math.cos(lat) * radius;
        const yOffset = Math.sin(lat) * radius * Math.cos(tilt);
        ctx.strokeStyle =
          deg === 0 ? 'rgba(16, 185, 129, 0.22)' : 'rgba(6, 182, 212, 0.11)';
        ctx.lineWidth = deg === 0 ? 1.15 : 0.8;
        ctx.beginPath();
        ctx.ellipse(gx, gy + yOffset, rLat, Math.abs(rLat * Math.sin(tilt)), 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Rotating 3D wireframe meridians
      const meridianCount = 8;
      for (let m = 0; m < meridianCount; m++) {
        const lon = spin + (m * Math.PI) / meridianCount;
        ctx.strokeStyle = m % 2 === 0 ? 'rgba(16, 185, 129, 0.14)' : 'rgba(6, 182, 212, 0.1)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        const steps = 40;
        for (let s = 0; s <= steps; s++) {
          const phi = (s / steps) * Math.PI * 2;
          const x3 = Math.cos(phi) * Math.sin(lon);
          const y3 = Math.sin(phi);
          const z3 = Math.cos(phi) * Math.cos(lon);

          // Apply tilt around X axis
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

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      drawHolographicGlobe();

      // Subtle ambient radial glows behind clusters
      const catFilter = activeCategoryRef.current;
      const baseAlpha = isMobile ? 0.42 : 0.86;

      // Determine nearest hovered node
      let hoveredIdx = -1;
      if (mouse.active) {
        let bestDist = 42;
        for (let i = 0; i < nodes.length; i++) {
          const d = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
          if (d < bestDist) {
            bestDist = d;
            hoveredIdx = i;
          }
        }
      }

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = nodes[edge.sourceIdx];
        const b = nodes[edge.targetIdx];

        const isHighlighted =
          hoveredIdx === edge.sourceIdx || hoveredIdx === edge.targetIdx;
        const matchesFilter =
          catFilter === 'all' ||
          a.category === catFilter ||
          b.category === catFilter;

        const alpha = isHighlighted
          ? 0.55
          : matchesFilter
            ? isMobile
              ? 0.08
              : 0.16
            : 0.04;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, a.color);
        grad.addColorStop(1, b.color);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHighlighted ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }

      // Draw glowing data pulses along edges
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
        ctx.globalAlpha = isMobile ? 0.35 : 0.85;
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 8);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(0.35, t < 0.5 ? a.color : b.color);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw nodes & subtle labels
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isHovered = i === hoveredIdx;
        const matchesFilter = catFilter === 'all' || n.category === catFilter;
        const nodeAlpha = matchesFilter ? baseAlpha : 0.18;

        ctx.save();
        ctx.globalAlpha = isHovered ? 1 : nodeAlpha;

        // Outer halo
        const haloRadius = n.radius * (isHovered ? 3.4 : 2.3);
        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloRadius);
        halo.addColorStop(0, n.glowColor);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Core circle
        ctx.fillStyle = '#0b1120';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isHovered ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 0.68, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner bright dot
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Label (always softly visible on desktop, crisp on hover)
        if (!isMobile || isHovered) {
          ctx.font = `${isHovered ? '600 11.5px' : '500 10px'} "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillStyle = isHovered ? '#f8fafc' : 'rgba(203, 213, 225, 0.58)';
          ctx.fillText(n.label, n.x, n.y + n.radius + 12);
        }

        ctx.restore();
      }
    };

    const loop = () => {
      if (!pausedRef.current) {
        stepPhysics();
      }
      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(obstacleInterval);
      window.removeEventListener('scroll', measureObstacles);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Ambient background glow gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070b12]"
      >
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-500/[0.06] blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-indigo-500/[0.05] blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)',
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
        className="fixed bottom-3.5 left-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0b101c]/80 px-3 py-1.5 font-mono text-[10.5px] tracking-wide text-slate-300/90 backdrop-blur-md transition hover:border-emerald-400/35 hover:text-white sm:text-[11px]"
      >
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            paused
              ? 'bg-amber-400'
              : 'animate-pulse bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
          }`}
        />
        <span>
          {paused
            ? 'SIMULATION PAUSED · click to resume'
            : 'LIVE SIMULATION · interactive physics graph'}
        </span>
      </button>
    </>
  );
};
