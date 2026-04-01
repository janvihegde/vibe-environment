import EditorfromMonaco from '@monaco-editor/react';
import { TerminalSquare, FileCode, X } from 'lucide-react';

export default function Editor({ code, onCodeChange, terminalOutput = [] }) {
  return (
    <main className="flex-1 flex flex-col bg-surface overflow-hidden relative shadow-2xl">
      {/* Tab Bar */}
      <div className="flex bg-surface-container-low border-b border-outline-variant/10">
        <div className="flex items-center gap-3 px-6 py-3 bg-surface border-b-2 border-primary text-xs font-semibold text-on-surface relative">
          <TerminalSquare size={14} className="text-primary" />
          <span>main.py</span>
          <X size={14} className="ml-4 opacity-30 hover:opacity-100 cursor-pointer transition-opacity" />
          {/* Tab Glow */}
          <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-primary neon-glow-primary opacity-50"></div>
        </div>
        
        <div className="flex items-center gap-3 px-6 py-3 text-on-surface-variant text-xs hover:bg-surface-container-high/50 cursor-pointer transition-all">
          <FileCode size={14} className="text-tertiary/60" />
          <span>app.js</span>
        </div>
      </div>

      {/* Code Window with Monaco Editor */}
      <div className="flex-1 flex overflow-hidden bg-surface relative">
        <EditorfromMonaco
          height="100%"
          language="python"
          theme="vs-dark"
          value={code}
          onChange={onCodeChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: '"JetBrains Mono", monospace',
            lineHeight: 24,
            padding: { top: 24 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
          }}
        />
        
        {/* MediaPipe Gesture Overlay Placeholder */}
        <div className="absolute bottom-6 right-8 w-48 h-32 bg-surface-container-high/40 backdrop-blur-md rounded-xl border border-outline-variant/30 flex flex-col items-center justify-center shadow-lg pointer-events-none z-10 transition-all">
           <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mb-2 animate-pulse neon-glow-primary">
              <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
           </div>
           <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-label">MediaPipe Overlay</span>
           <span className="text-[8px] text-on-surface-variant/60">Awaiting Antigravity Data</span>
        </div>
      </div>

      {/* Terminal Area */}
      <div className="h-48 bg-surface-container-lowest border-t border-outline-variant/15 flex flex-col font-mono text-[11px]">
        <div className="flex items-center gap-6 px-6 py-2.5 bg-surface-container-low border-b border-outline-variant/10">
          <button className="text-primary border-b-2 border-primary pb-0.5 font-bold tracking-wider">TERMINAL</button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">OUTPUT</button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">DEBUG CONSOLE</button>
          <button className="text-on-surface-variant hover:text-on-surface transition-colors">PROBLEMS</button>
        </div>
        
        <div className="flex-1 p-5 overflow-y-auto text-on-surface/70 leading-relaxed">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-primary opacity-80">➜</span>
            <span className="text-primary-fixed-dim">user@vibe:~/project$</span>
            <span className="text-on-surface">MCP Execution Bridge</span>
          </div>
          {terminalOutput.length > 0 ? (
            terminalOutput.map((line, idx) => (
              <div key={idx} className="mb-1 text-on-surface-variant font-mono whitespace-pre-wrap">{line}</div>
            ))
          ) : (
            <div className="mb-1 text-on-surface-variant/50">Awaiting execution...</div>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-primary opacity-80">➜</span>
            <span className="text-primary-fixed-dim">user@vibe:~/project$</span>
            <span className="w-1.5 h-4 bg-primary/40 animate-pulse"></span>
          </div>
        </div>
      </div>
    </main>
  );
}
