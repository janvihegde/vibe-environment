import { Search, Play, Bug, Brain, Settings, UserCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="flex justify-between items-center w-full px-6 border-b border-outline-variant/20 bg-surface-container-lowest docked full-width top-0 h-16 z-50">
      <div className="flex items-center gap-8">
        <span className="text-xl font-black tracking-tighter text-[#e6e5e5] bg-clip-text text-transparent bg-gradient-to-r from-on-surface to-on-surface/60">
          Vibe Environment
        </span>
        <div className="hidden md:flex items-center bg-surface-container-high px-4 py-1.5 rounded-full border border-outline-variant/10 w-80">
          <Search className="text-on-surface-variant text-sm mr-3" size={16} />
          <span className="text-xs font-label text-on-surface-variant/60 tracking-tight">Search files or actions...</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 mr-4 border-r border-outline-variant/20 pr-4">
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 flex items-center gap-2 neon-glow-primary hover:brightness-110">
            <Play size={16} className="fill-current" />
            Run
          </button>
          <button className="bg-surface-container-high text-secondary hover:bg-surface-container-highest px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 flex items-center gap-2 border border-secondary/20">
            <Bug size={16} />
            Debug
          </button>
          <button className="text-tertiary hover:bg-tertiary/10 px-5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 flex items-center gap-2 border border-tertiary/30">
            <Brain size={16} />
            Explain
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/20 rounded-full transition-all">
            <Settings size={20} />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-surface-container-highest to-outline-variant/30 flex items-center justify-center border border-outline-variant/20 cursor-pointer overflow-hidden">
            <UserCircle size={20} className="text-on-surface-variant" />
          </div>
        </div>
      </div>
    </header>
  );
}
