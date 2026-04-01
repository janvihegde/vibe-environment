import { X, Zap, Copy, ThumbsUp, ThumbsDown, PlusCircle, ArrowUp, Mic, Image as ImageIcon } from 'lucide-react';

export default function AIPanel() {
  return (
    <aside className="w-96 bg-surface-container-low border-l border-outline-variant/15 hidden xl:flex flex-col z-30 shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
      <div className="p-6 flex items-center justify-between border-b border-outline-variant/10 bg-surface-container-low/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-tertiary neon-glow-tertiary"></div>
          <span className="text-[11px] font-black font-label uppercase tracking-[0.25em] text-on-surface">Intelligent Monolith</span>
        </div>
        <button className="p-1 hover:bg-surface-bright/20 rounded-full transition-all text-on-surface-variant hover:text-on-surface">
          <X size={16} />
        </button>
      </div>
      
      {/* Chat Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-10">
        
        {/* User Message */}
        <div className="flex flex-col items-end gap-2 group">
          <div className="bg-surface-container-highest/20 text-on-surface text-[13px] p-4 rounded-2xl max-w-[85%] leading-relaxed">
            How do I optimize the resonance core calculation in my <code className="bg-surface-container-lowest px-1.5 py-0.5 rounded text-primary font-mono text-[11px]">main.py</code>?
          </div>
          <span className="text-[10px] text-on-surface-variant/40 px-2 uppercase tracking-wider font-label">You • 10:42 AM</span>
        </div>

        {/* AI Message */}
        <div className="flex flex-col items-start gap-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-md bg-tertiary/20 flex items-center justify-center border border-tertiary/30">
              <Zap size={14} className="text-tertiary fill-tertiary" />
            </div>
            <span className="text-[11px] font-bold text-tertiary font-label uppercase tracking-widest">Monolith</span>
          </div>
          
          <div className="bg-surface-container-highest/40 border border-outline-variant/10 text-on-surface text-[13px] p-5 rounded-2xl shadow-sm leading-relaxed w-full">
            <p className="mb-4 opacity-90">
              To optimize the resonance core calculation, prioritize a <span className="text-tertiary font-semibold">state-lookup architecture</span>. This eliminates redundant conditional branching in high-frequency loops.
            </p>
            
            <div className="bg-surface-container-lowest/60 p-4 rounded-xl font-mono text-[11px] border border-outline-variant/10 mb-4">
              <div className="text-on-surface-variant/60 mb-2 italic"># Optimized approach</div>
              <div className="mb-1"><span className="text-tertiary">STATES</span> = {'{'}<span className="text-primary">0.85</span>: <span className="text-secondary-fixed">"PEAK"</span>{'}'}</div>
              <div><span className="text-tertiary">return</span> STATES.get(intensity, <span className="text-secondary-fixed">"BASE"</span>)</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="bg-tertiary/10 text-tertiary text-[10px] font-bold px-4 py-2 rounded-lg border border-tertiary/20 hover:bg-tertiary hover:text-on-tertiary transition-all">Apply Change</button>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 text-on-surface-variant/50 hover:text-on-surface hover:bg-surface-bright/20 rounded transition-colors">
                  <Copy size={16} />
                </button>
                <button className="p-1.5 text-on-surface-variant/50 hover:text-on-surface hover:bg-surface-bright/20 rounded transition-colors">
                  <ThumbsUp size={16} />
                </button>
                <button className="p-1.5 text-on-surface-variant/50 hover:text-on-surface hover:bg-surface-bright/20 rounded transition-colors">
                  <ThumbsDown size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* AI Input Box */}
      <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/10">
        <div className="relative flex flex-col gap-3">
          <div className="relative flex items-center bg-surface-container-highest/40 border border-outline-variant/20 rounded-2xl focus-within:border-tertiary/40 focus-within:ring-1 focus-within:ring-tertiary/20 transition-all p-2">
            <button className="p-2 text-on-surface-variant/50 hover:text-tertiary transition-colors">
              <PlusCircle size={20} />
            </button>
            <textarea 
              className="flex-1 bg-transparent border-none text-[13px] py-1.5 px-2 text-on-surface focus:ring-0 resize-none placeholder:text-on-surface-variant/30 min-h-[38px] outline-none" 
              placeholder="Message Vibe..." 
              rows={1}
            ></textarea>
            <button className="ml-2 p-2 bg-tertiary text-on-tertiary rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all neon-glow-tertiary">
              <ArrowUp size={20} className="fill-current" />
            </button>
          </div>
          
          <div className="flex items-center justify-between px-1">
            <div className="flex gap-4">
              <Mic size={18} className="text-on-surface-variant/40 hover:text-tertiary cursor-pointer transition-colors" />
              <ImageIcon size={18} className="text-on-surface-variant/40 hover:text-tertiary cursor-pointer transition-colors" />
            </div>
            <span className="text-[9px] text-on-surface-variant/30 font-label uppercase tracking-[0.2em] font-bold">CORE v1.2.0 AI-PRO</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
