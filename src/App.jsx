import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { useGestures } from './hooks/useGestures';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import AIPanel from './components/AIPanel';
import { RefreshCw, AlertCircle, AlertTriangle, Bell } from 'lucide-react';

const defaultCode = `import time
import random

def calculate_vibes(intensity):
    core_status = "ALIGNED"
    if intensity > 0.85:
        core_status = "PEAK_PERFORMANCE"
    return core_status

def main():
    print("Starting Vibe Core...")
    vibe_score = calculate_vibes(0.92)
    print(f"Current State: {vibe_score}")

if __name__ == "__main__":
    main()
`;

function App() {
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [code, setCode] = useState(defaultCode);

  const handleGesture = async (action) => {
    if (action === 'RUN_CODE') {
      console.log("✌️ Gesture detected! Attempting to call 'execute_code' MCP Tool...");
      
      try {
        const response = await fetch('http://localhost:3001/mcp/execute', {
          method: 'POST', 
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code })
        });
        const data = await response.json();
        setTerminalOutput(prev => [...prev, ...(data.logs || []), data.result].filter(Boolean));
      } catch (err) {
        console.error("Failed to execute code via MCP bridge:", err);
      }
    }
  };

  const videoRef = useGestures(handleGesture);

  return (
    <>
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Editor code={code} onCodeChange={setCode} terminalOutput={terminalOutput} />
        <AIPanel />
      </div>

      <div className="fixed bottom-4 right-4 w-48 h-32 z-50 pointer-events-none">
        <video 
          ref={videoRef} 
          className="w-full h-full border-2 border-[#39ff14] rounded-lg opacity-30 grayscale object-cover pointer-events-none" 
          autoPlay 
          playsInline 
          muted 
        />
        <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#39ff14]/20 border border-[#39ff14]/50 rounded text-[9px] font-bold text-[#39ff14] animate-pulse tracking-widest shadow-[0_0_8px_rgba(57,255,20,0.5)]">
          AG_SENSOR_ACTIVE
        </div>
      </div>

      {/* Status Bar */}
      <footer className="h-7 bg-primary text-on-primary flex items-center justify-between px-4 text-[10px] font-bold font-label tracking-wide neon-glow-primary z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors">
            <RefreshCw size={14} />
            <span className="uppercase">Branch: main*</span>
          </div>
          <div className="flex items-center gap-4 border-l border-on-primary/20 pl-4">
            <div className="flex items-center gap-1.5 cursor-pointer">
              <AlertCircle size={14} />
              <span>0</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer">
              <AlertTriangle size={14} />
              <span>2</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 opacity-90">
            <span>Spaces: 4</span>
            <span>UTF-8</span>
            <span className="font-bold">Python 3.11.2</span>
          </div>
          <div className="flex items-center gap-2 border-l border-on-primary/20 pl-4">
            <Bell size={14} className="cursor-pointer hover:scale-110 transition-transform" />
            <span className="w-1.5 h-1.5 bg-secondary-fixed rounded-full animate-pulse shadow-[0_0_8px_#ffe084]"></span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
