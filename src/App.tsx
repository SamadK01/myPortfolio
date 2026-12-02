import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { AudioToggle } from './components/AudioToggle';
import { CenterColumn } from './components/CenterColumn';
import { ConnectCard } from './components/ConnectCard';
import { GitHubActivityCard } from './components/GitHubActivityCard';
import { HeroProfileCard } from './components/HeroProfileCard';
import { PhysicsBackground } from './components/PhysicsBackground';
import { ProjectModal } from './components/ProjectModal';
import { SkillsGraphModal } from './components/SkillsGraphModal';
import { TerminalPalette } from './components/TerminalPalette';
import { UltraStoreModal } from './components/UltraStoreModal';
import { PROJECTS, type ProjectItem, type SkillCategory } from './data/portfolio';
import { soundEngine } from './utils/soundEngine';

export const App: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [skillsModalOpen, setSkillsModalOpen] = useState(false);
  const [ultraStoreOpen, setUltraStoreOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');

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
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectProject = (project: ProjectItem) => {
    if (project.id === 'skills-graph') {
      setSkillsModalOpen(true);
    } else {
      setActiveProject(project);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070b12] text-slate-100">
      <PhysicsBackground activeCategory={activeCategory} />
      <AudioToggle />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1360px] items-center px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid w-full grid-cols-1 items-start gap-4 lg:grid-cols-[295px_minmax(0,1fr)_345px] lg:gap-5 xl:grid-cols-[310px_minmax(0,1fr)_375px]">
          {/* LEFT COLUMN: GitHub Activity + Connect */}
          <div className="order-3 flex flex-col gap-4 lg:order-1">
            <GitHubActivityCard />
            <ConnectCard onOpenTerminal={() => setTerminalOpen(true)} />
          </div>

          {/* CENTER COLUMN: 4 Interactive Cards + Published npm Packages */}
          <div className="order-2 lg:order-2">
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

      {/* Bottom-right Ctrl + K Command Palette Shortcut Pill */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playModalOpen();
          setTerminalOpen(true);
        }}
        title="Open interactive Terminal & Command Palette (Ctrl+K)"
        className="fixed right-3.5 bottom-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0b101c]/80 px-3 py-1.5 font-mono text-[10.5px] tracking-wide text-slate-300/90 backdrop-blur-md transition hover:border-emerald-400/35 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.45)] sm:text-[11px]"
      >
        <Terminal className="h-3.5 w-3.5 text-emerald-400" />
        <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
          Ctrl + K
        </kbd>
        <span className="hidden sm:inline text-slate-400">Command Palette</span>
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
        onOpenSkillsGraph={() => {
          const skillsProject = PROJECTS.find((p) => p.id === 'skills-graph');
          if (skillsProject) setSkillsModalOpen(true);
        }}
      />
    </div>
  );
};

export default App;
