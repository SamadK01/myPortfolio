import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { AudioToggle } from './components/AudioToggle';
import { CenterColumn } from './components/CenterColumn';
import { ConnectCard } from './components/ConnectCard';
import { ExperienceSnapshotCard } from './components/ExperienceSnapshotCard';
import { GitHubActivityCard } from './components/GitHubActivityCard';
import { HeroProfileCard } from './components/HeroProfileCard';
import { LiveSkillHudSection } from './components/LiveSkillHudSection';
import { PhysicsBackground } from './components/PhysicsBackground';
import { ProjectModal } from './components/ProjectModal';
import { SkillsGraphModal } from './components/SkillsGraphModal';
import { TerminalPalette, type SiteTheme } from './components/TerminalPalette';
import { UltraStoreModal } from './components/UltraStoreModal';
import {
  PROJECTS,
  SKILL_NODES,
  type ProjectItem,
  type SkillCategory,
  type SkillNodeMeta,
} from './data/portfolio';
import { soundEngine } from './utils/soundEngine';

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [skillsModalOpen, setSkillsModalOpen] = useState(false);
  const [ultraStoreOpen, setUltraStoreOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');
  const [activeSkill, setActiveSkill] = useState<SkillNodeMeta>(SKILL_NODES[0]);
  const [siteTheme, setSiteTheme] = useState<SiteTheme>('emerald');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => {
          if (!prev) soundEngine.playModalOpen();
          return !prev;
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.glass-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const handleSelectProject = (project: ProjectItem) => {
    if (project.id === 'skills-graph') {
      setSkillsModalOpen(true);
    } else {
      setActiveProject(project);
    }
  };

  return (
    <div
      data-theme={siteTheme}
      className="relative min-h-screen w-full overflow-x-hidden bg-[#050810] text-slate-100"
    >
      <PhysicsBackground
        activeCategory={activeCategory}
        onActiveSkillChange={setActiveSkill}
      />
      <AudioToggle />

      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center px-4 pt-20 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:min-h-[88vh] lg:px-8 lg:py-12">
        <div className="grid w-full grid-cols-1 items-stretch gap-4 lg:grid-cols-[300px_minmax(0,1fr)_345px] lg:gap-5 xl:grid-cols-[315px_minmax(0,1fr)_370px]">
          {/* LEFT COLUMN: Connect (Top) + Experience Snapshot + GitHub Activity (Bottom) */}
          <div className="order-3 flex flex-col justify-between gap-4 lg:order-1">
            <ConnectCard onOpenTerminal={() => setTerminalOpen(true)} />
            <ExperienceSnapshotCard onOpenTerminal={() => setTerminalOpen(true)} />
            <GitHubActivityCard />
          </div>

          {/* CENTER COLUMN: 4 Interactive Cards + Published npm Packages */}
          <div className="order-2 flex flex-col justify-between lg:order-2">
            <CenterColumn
              onSelectProject={handleSelectProject}
              onOpenUltraStore={() => setUltraStoreOpen(true)}
            />
          </div>

          {/* RIGHT COLUMN: Hero Profile Card */}
          <div className="order-1 lg:order-3">
            <HeroProfileCard />
          </div>
        </div>
      </main>

      {/* Lower Open Interactive Physics Network Showcase */}
      <LiveSkillHudSection
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
        activeSkill={activeSkill}
        onOpenFullGraph={() => setSkillsModalOpen(true)}
      />

      {/* Bottom-right Ctrl + K Command Palette Shortcut Pill */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playModalOpen();
          setTerminalOpen(true);
        }}
        title="Open interactive Terminal & Command Palette (Ctrl+K)"
        className="fixed right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#090e1a]/85 px-2.5 py-1.5 font-mono text-[10.5px] tracking-wide text-slate-300/90 backdrop-blur-md transition hover:border-emerald-400/35 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] sm:right-3.5 sm:bottom-3.5 sm:gap-2 sm:px-3 sm:text-[11px]"
      >
        <Terminal className="h-3.5 w-3.5 text-emerald-400" />
        <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
          Ctrl + K
        </kbd>
        <span className="hidden text-slate-400 sm:inline">Command Palette</span>
      </button>

      {/* Interactive Skills Graph Modal */}
      {skillsModalOpen && (
        <SkillsGraphModal
          onClose={() => setSkillsModalOpen(false)}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
        />
      )}

      {/* Project Detail Modal (Hireside / Tabbed SaaS Suite / Tabbed GitHub Labs) */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      {/* UltraStore MMKV Benchmark Modal */}
      {ultraStoreOpen && (
        <UltraStoreModal onClose={() => setUltraStoreOpen(false)} />
      )}

      {/* Interactive Terminal & Ctrl+K Command Palette */}
      <TerminalPalette
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        currentTheme={siteTheme}
        onChangeTheme={setSiteTheme}
        onOpenSkillsGraph={() => {
          const skillsProject = PROJECTS.find((p) => p.id === 'skills-graph');
          if (skillsProject) setSkillsModalOpen(true);
        }}
      />
    </div>
  );
};

export default App;
