import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Award, Minus, Plus, RotateCcw, Search, X } from 'lucide-react';
import {
  CATEGORY_META,
  CERTIFICATIONS,
  SKILL_NODES,
  type SkillCategory,
  type SkillNodeMeta,
} from '../data/portfolio';
import { soundEngine } from '../utils/soundEngine';

interface SkillsGraphModalProps {
  onClose: () => void;
  activeCategory: SkillCategory | 'all';
  onChangeCategory: (cat: SkillCategory | 'all') => void;
}

interface GraphNode extends SkillNodeMeta {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const CATEGORY_TABS: Array<{ id: SkillCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile Core' },
  { id: 'offline', label: 'Offline & Security' },
  { id: 'fullstack', label: 'Multi-Tenant SaaS' },
  { id: 'devops', label: 'CI/CD & AI' },
];

export const SkillsGraphModal: React.FC<SkillsGraphModalProps> = ({
  onClose,
  activeCategory,
  onChangeCategory,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [query, setQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<SkillNodeMeta>(SKILL_NODES[0]);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [zoomPct, setZoomPct] = useState(100);

  const transformRef = useRef({ zoom: 1, panX: 0, panY: 0 });
  const resetViewRef = useRef<(() => void) | null>(null);
  const adjustZoomRef = useRef<((delta: number) => void) | null>(null);

  const filteredIds = useMemo(() => {
    const q = query.trim().toLowerCase();
    return new Set(
      SKILL_NODES.filter((n) => {
        const matchCat = activeCategory === 'all' || n.category === activeCategory;
        const matchQuery =
          !q ||
          n.label.toLowerCase().includes(q) ||
          n.categoryLabel.toLowerCase().includes(q) ||
          n.projects.some((p) => p.toLowerCase().includes(q)) ||
          n.summary.toLowerCase().includes(q);
        return matchCat && matchQuery;
      }).map((n) => n.id)
    );
  }, [activeCategory, query]);

  const filteredIdsRef = useRef(filteredIds);
  filteredIdsRef.current = filteredIds;

  const selectedIdRef = useRef(selectedSkill.id);
  selectedIdRef.current = selectedSkill.id;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.parentElement?.clientWidth ?? window.innerWidth;
    let height = canvas.parentElement?.clientHeight ?? window.innerHeight - 120;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupSize = () => {
      width = canvas.parentElement?.clientWidth ?? window.innerWidth;
      height = canvas.parentElement?.clientHeight ?? window.innerHeight - 120;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setupSize();

    const clusterCenters: Record<SkillCategory, { x: number; y: number }> = {
      mobile: { x: width * 0.27, y: height * 0.34 },
      offline: { x: width * 0.71, y: height * 0.32 },
      fullstack: { x: width * 0.68, y: height * 0.7 },
      devops: { x: width * 0.29, y: height * 0.72 },
    };

    const idToIdx = new Map<string, number>();
    const nodes: GraphNode[] = SKILL_NODES.map((n, idx) => {
      idToIdx.set(n.id, idx);
      const center = clusterCenters[n.category];
      const angle = idx * 2.39996;
      return {
        ...n,
        x: center.x + Math.cos(angle) * 85,
        y: center.y + Math.sin(angle) * 70,
        vx: 0,
        vy: 0,
      };
    });

    const edges: Array<[number, number]> = [];
    const seen = new Set<string>();
    nodes.forEach((n, a) => {
      n.connections.forEach((targetId) => {
        const b = idToIdx.get(targetId);
        if (b === undefined || b === a) return;
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (!seen.has(key)) {
          seen.add(key);
          edges.push([a, b]);
        }
      });
    });

    let dragIdx = -1;
    let isPanning = false;
    let panStartX = 0;
    let panStartY = 0;
    let hoverIdx = -1;

    const screenToWorld = (sx: number, sy: number) => {
      const { zoom, panX, panY } = transformRef.current;
      return {
        x: (sx - panX) / zoom,
        y: (sy - panY) / zoom,
      };
    };

    const getPointerScreen = (e: PointerEvent | WheelEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { sx: e.clientX - rect.left, sy: e.clientY - rect.top };
    };

    const applyZoom = (factor: number, centerSx: number, centerSy: number) => {
      const t = transformRef.current;
      const nextZoom = Math.max(0.55, Math.min(2.2, t.zoom * factor));
      const worldX = (centerSx - t.panX) / t.zoom;
      const worldY = (centerSy - t.panY) / t.zoom;
      t.zoom = nextZoom;
      t.panX = centerSx - worldX * nextZoom;
      t.panY = centerSy - worldY * nextZoom;
      setZoomPct(Math.round(nextZoom * 100));
    };

    resetViewRef.current = () => {
      transformRef.current = { zoom: 1, panX: 0, panY: 0 };
      setZoomPct(100);
    };
    adjustZoomRef.current = (delta: number) => {
      applyZoom(delta > 0 ? 1.18 : 0.85, width / 2, height / 2);
    };

    const onPointerDown = (e: PointerEvent) => {
      const { sx, sy } = getPointerScreen(e);
      const world = screenToWorld(sx, sy);

      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(nodes[i].x - world.x, nodes[i].y - world.y);
        if (d < nodes[i].radius + 16) {
          dragIdx = i;
          soundEngine.playClick(620, 0.025);
          setSelectedSkill(SKILL_NODES[i]);
          setInspectorOpen(true);
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      // Start panning empty canvas
      isPanning = true;
      panStartX = sx - transformRef.current.panX;
      panStartY = sy - transformRef.current.panY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const { sx, sy } = getPointerScreen(e);
      if (dragIdx >= 0) {
        const world = screenToWorld(sx, sy);
        nodes[dragIdx].x = world.x;
        nodes[dragIdx].y = world.y;
        nodes[dragIdx].vx = 0;
        nodes[dragIdx].vy = 0;
        return;
      }

      if (isPanning) {
        transformRef.current.panX = sx - panStartX;
        transformRef.current.panY = sy - panStartY;
        return;
      }

      const world = screenToWorld(sx, sy);
      let found = -1;
      for (let i = 0; i < nodes.length; i++) {
        if (Math.hypot(nodes[i].x - world.x, nodes[i].y - world.y) < nodes[i].radius + 15) {
          found = i;
          break;
        }
      }
      if (found !== hoverIdx && found >= 0) {
        setSelectedSkill(SKILL_NODES[found]);
      }
      hoverIdx = found;
      canvas.style.cursor = found >= 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (dragIdx >= 0 || isPanning) {
        dragIdx = -1;
        isPanning = false;
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
        canvas.style.cursor = hoverIdx >= 0 ? 'pointer' : 'grab';
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { sx, sy } = getPointerScreen(e);
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      applyZoom(factor, sx, sy);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', setupSize);

    let rafId = 0;

    const tick = () => {
      // Cluster pull
      for (let i = 0; i < nodes.length; i++) {
        if (i === dragIdx) continue;
        const n = nodes[i];
        const center = clusterCenters[n.category];
        n.vx += (center.x - n.x) * 0.0028;
        n.vy += (center.y - n.y) * 0.0028;
      }

      // Link spring forces
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const f = (dist - 145) * 0.0022;
        if (aIdx !== dragIdx) {
          a.vx += (dx / dist) * f;
          a.vy += (dy / dist) * f;
        }
        if (bIdx !== dragIdx) {
          b.vx -= (dx / dist) * f;
          b.vy -= (dy / dist) * f;
        }
      }

      // Pairwise repulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 145) {
            const push = ((145 - d) / 145) * 1.45;
            if (i !== dragIdx) {
              a.vx -= (dx / d) * push;
              a.vy -= (dy / d) * push;
            }
            if (j !== dragIdx) {
              b.vx += (dx / d) * push;
              b.vy += (dy / d) * push;
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        if (i === dragIdx) continue;
        const n = nodes[i];
        n.vx *= 0.88;
        n.vy *= 0.88;
        n.x = Math.max(60, Math.min(width - 60, n.x + n.vx));
        n.y = Math.max(40, Math.min(height - 50, n.y + n.vy));
      }

      // Hard position-based label collision solver
      for (let iter = 0; iter < 3; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minLabelX = Math.max(106, (a.label.length + b.label.length) * 3.6 + 30);
            const minLabelY = 48;
            if (Math.abs(dx) < minLabelX && Math.abs(dy) < minLabelY) {
              const overlapX = minLabelX - Math.abs(dx);
              const overlapY = minLabelY - Math.abs(dy);
              if (overlapX < overlapY) {
                const signX = dx >= 0 ? 1 : -1;
                const shift = overlapX * 0.34 * signX;
                if (i !== dragIdx) a.x -= shift;
                if (j !== dragIdx) b.x += shift;
              } else {
                const signY = dy >= 0 ? 1 : -1;
                const shift = overlapY * 0.38 * signY;
                if (i !== dragIdx) a.y -= shift;
                if (j !== dragIdx) b.y += shift;
              }
            }
          }
        }
      }

      // Render canvas
      ctx.clearRect(0, 0, width, height);

      // Subtle background grid in screen space
      ctx.save();
      ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
      const gridStep = 34;
      for (let gx = (transformRef.current.panX % gridStep + gridStep) % gridStep; gx < width; gx += gridStep) {
        for (let gy = (transformRef.current.panY % gridStep + gridStep) % gridStep; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }
      ctx.restore();

      ctx.save();
      ctx.translate(transformRef.current.panX, transformRef.current.panY);
      ctx.scale(transformRef.current.zoom, transformRef.current.zoom);

      const activeSet = filteredIdsRef.current;
      const spotlightIdx = hoverIdx >= 0 ? hoverIdx : idToIdx.get(selectedIdRef.current) ?? -1;
      const spotlightNode = spotlightIdx >= 0 ? nodes[spotlightIdx] : null;
      const connectedIds = new Set<string>(
        spotlightNode ? [spotlightNode.id, ...spotlightNode.connections] : []
      );

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const involvesSpotlight =
          spotlightNode !== null && (a.id === spotlightNode.id || b.id === spotlightNode.id);
        const bothVisible = activeSet.has(a.id) && activeSet.has(b.id);

        let edgeAlpha = 0.22;
        if (!bothVisible) edgeAlpha = 0.04;
        else if (hoverIdx >= 0) edgeAlpha = involvesSpotlight ? 0.85 : 0.07;
        else if (involvesSpotlight) edgeAlpha = 0.72;

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, involvesSpotlight ? '#10b981' : a.color);
        grad.addColorStop(1, involvesSpotlight ? '#06b6d4' : b.color);

        ctx.save();
        ctx.globalAlpha = edgeAlpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = involvesSpotlight ? 2.1 : 1.05;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const visible = activeSet.has(n.id);
        const isSpotlight = spotlightNode?.id === n.id;
        const isNeighbor = connectedIds.has(n.id);

        let nodeAlpha = 1;
        if (!visible) nodeAlpha = 0.14;
        else if (hoverIdx >= 0 && !isNeighbor) nodeAlpha = 0.24;

        ctx.save();
        ctx.globalAlpha = nodeAlpha;

        if (isSpotlight || (hoverIdx >= 0 && isNeighbor)) {
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius * 3.5);
          halo.addColorStop(0, n.glowColor);
          halo.addColorStop(1, 'transparent');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = isSpotlight ? n.color : '#090f1b';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = isSpotlight ? 2.8 : 1.85;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * (isSpotlight ? 1.05 : 0.9), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (!isSpotlight) {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.font = `${isSpotlight ? '600 12px' : '500 11px'} "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillStyle = isSpotlight ? '#ffffff' : isNeighbor ? '#e2e8f0' : '#94a3b8';
        ctx.fillText(n.label, n.x, n.y + n.radius + 16);
        ctx.restore();
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', setupSize);
    };
  }, []);

  const catStyle = CATEGORY_META[selectedSkill.category];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Interactive Skills Graph"
      className="fixed inset-0 z-50 flex flex-col bg-[#060a10] text-slate-100"
    >
      {/* Top Header Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#080d16]/90 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-wide text-emerald-300 sm:text-sm">
            // skills_graph · architecture network
          </span>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick(580, 0.025);
                  onChangeCategory(tab.id);
                }}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${active
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}

          <div className="relative ml-1 hidden sm:block">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className="w-36 rounded-full border border-white/[0.08] bg-slate-900/80 py-1 pr-3 pl-8 font-mono text-[11px] text-slate-200 placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick(520, 0.025);
            onClose();
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-500/15 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>back</span>
        </button>
      </header>

      {/* Full-Viewport Interactive Canvas + Floating Inspector */}
      <div className="relative flex-1 overflow-hidden bg-[#060a10]">
        <canvas ref={canvasRef} className="block h-full w-full touch-none" />

        {/* Top-Right Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0b111d]/85 p-1 font-mono text-[11px] backdrop-blur-md">
          <button
            type="button"
            onClick={() => adjustZoomRef.current?.(-1)}
            title="Zoom out"
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center text-slate-300">{zoomPct}%</span>
          <button
            type="button"
            onClick={() => adjustZoomRef.current?.(1)}
            title="Zoom in"
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => resetViewRef.current?.()}
            title="Reset view"
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/[0.08] hover:text-emerald-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Floating Skill Inspector Card */}
        {inspectorOpen && (
          <div className="glass-modal absolute right-4 bottom-4 z-10 w-[calc(100%-2rem)] max-w-sm rounded-2xl p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span
                className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: catStyle.bg,
                  borderColor: catStyle.border,
                  color: catStyle.text,
                }}
              >
                {selectedSkill.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setInspectorOpen(false)}
                aria-label="Hide inspector"
                className="rounded-md p-1 text-slate-400 hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-white">{selectedSkill.label}</h3>
              <span className="font-mono text-xs text-emerald-300">
                {selectedSkill.years}
              </span>
            </div>

            {/* Proficiency Bar */}
            <div className="mt-2.5">
              <div className="mb-1 flex items-center justify-between font-mono text-[10.5px]">
                <span className="text-slate-400">Production Proficiency</span>
                <span className="text-cyan-300">{selectedSkill.proficiency}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                  style={{ width: `${selectedSkill.proficiency}%` }}
                />
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {selectedSkill.summary}
            </p>

            {/* Production Projects Using This Skill */}
            <div className="mt-3">
              <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Used In Production
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.projects.map((proj) => (
                  <span
                    key={proj}
                    className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] text-emerald-200"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            {/* Connected Nodes */}
            <div className="mt-3">
              <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Connected Nodes
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.connections.map((connId) => {
                  const target = SKILL_NODES.find((s) => s.id === connId);
                  if (!target) return null;
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick(640, 0.025);
                        setSelectedSkill(target);
                      }}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-slate-300 transition hover:border-cyan-400/45 hover:text-cyan-200"
                    >
                      {target.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Hint & Verified Certifications Strip */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#080d16]/95 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
          <span>drag nodes · hover to inspect · scroll to zoom</span>
          <span className="hidden text-slate-600 sm:inline">|</span>
          <span className="hidden text-slate-500 sm:inline">
            {filteredIds.size}/{SKILL_NODES.length} active
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-emerald-300">
            <Award className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Credentials:</span>
          </span>
          {CERTIFICATIONS.slice(0, 4).map((cert) => (
            <span
              key={cert.badge}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-slate-200"
            >
              {cert.badge}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
};
