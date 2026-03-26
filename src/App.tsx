/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative font-sans selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-900/20 blur-[120px]" />
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-black tracking-tighter mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 neon-text-cyan">NEON</span>
            <span className="text-white mx-2">×</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-500 neon-text-magenta">BEATS</span>
          </h1>
          <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">Cybernetic Entertainment System</p>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 max-w-6xl mx-auto w-full">
          {/* Game Section */}
          <div className="flex-1 w-full flex justify-center">
            <SnakeGame />
          </div>

          {/* Music Player Section */}
          <div className="w-full lg:w-96 shrink-0">
            <MusicPlayer />
          </div>
        </main>
        
        <footer className="mt-12 text-center text-slate-600 font-mono text-xs">
          SYS.VER.1.0.4 // AI_GENERATED_TRACKS // READY
        </footer>
      </div>
    </div>
  );
}

