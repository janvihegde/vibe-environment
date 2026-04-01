import { 
  FolderOpen, Search, LayoutGrid, Puzzle, User, Settings, 
  MoreHorizontal, ChevronRight, TerminalSquare, FileCode, FileText 
} from 'lucide-react';

export default function Sidebar() {
  return (
    <>
      <aside className="hidden md:flex flex-col h-full w-14 bg-surface-container-lowest border-r border-outline-variant/15 py-6 items-center justify-between z-40">
        <div className="flex flex-col gap-8 items-center">
          <div className="relative group">
            <button className="p-2.5 text-primary bg-primary/5 rounded-xl border border-primary/10 transition-all duration-300">
              <FolderOpen size={20} className="fill-primary/20" />
            </button>
            <div className="absolute left-full ml-4 px-2 py-1 bg-surface-container-high text-[10px] text-on-surface rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-outline-variant/10">
              Explorer
            </div>
          </div>
          <div className="relative group">
            <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <Search size={20} />
            </button>
          </div>
          <div className="relative group">
            <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <LayoutGrid size={20} />
            </button>
          </div>
          <div className="relative group">
            <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <Puzzle size={20} />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-6 items-center">
          <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
            <User size={20} />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
            <Settings size={20} />
          </button>
        </div>
      </aside>

      {/* File Explorer Panel */}
      <nav className="w-64 bg-surface-container-low border-r border-outline-variant/15 hidden lg:flex flex-col">
        <div className="px-5 py-4 flex justify-between items-center border-b border-outline-variant/5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/80 font-label">Project Explorer</span>
          <MoreHorizontal size={14} className="text-on-surface-variant cursor-pointer hover:text-on-surface transition-colors" />
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <div className="flex items-center gap-2 px-5 py-2 text-on-surface text-[11px] font-bold tracking-tight hover:bg-surface-container-high/50 cursor-pointer transition-colors group">
            <ChevronRight size={14} className="group-hover:rotate-90 transition-transform" />
            <span className="uppercase">VIBE-PROJECT</span>
          </div>
          
          <div className="mt-2">
            <div className="flex items-center gap-3 px-8 py-2.5 bg-primary/5 text-primary text-[12px] font-medium border-r-2 border-primary cursor-pointer">
              <TerminalSquare size={16} />
              <span>main.py</span>
            </div>
            <div className="flex items-center gap-3 px-8 py-2.5 text-on-surface-variant hover:bg-surface-container-high/30 text-[12px] cursor-pointer transition-all">
              <FileCode size={16} className="text-tertiary/70" />
              <span>app.js</span>
            </div>
            <div className="flex items-center gap-3 px-8 py-2.5 text-on-surface-variant hover:bg-surface-container-high/30 text-[12px] cursor-pointer transition-all">
              <FileCode size={16} className="text-tertiary/70" />
              <span>utils.js</span>
            </div>
            <div className="flex items-center gap-3 px-8 py-2.5 text-on-surface-variant hover:bg-surface-container-high/30 text-[12px] cursor-pointer transition-all">
              <FileText size={16} className="text-secondary/70" />
              <span>README.md</span>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
