/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, ExternalLink } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 relative scanlines">
      {/* Background Grid Decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-6xl flex items-center justify-between mb-12 z-10"
      >
        <div className="flex flex-col">
          <h1 className="text-4xl font-black italic tracking-tighter text-white flex items-center gap-3 glitch">
            <span className="bg-cyan-500 text-black px-2 py-0.5 rounded transform -skew-x-12">NEON</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">RHYTHM</span>
          </h1>
          <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.4em] ml-1">Terminal Protocol v1.0.4</p>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <button className="text-zinc-500 hover:text-cyan-400 transition-colors flex items-center gap-2 text-xs font-mono">
            <Github size={14} /> SOURCE
          </button>
          <button className="text-zinc-500 hover:text-magenta-400 transition-colors flex items-center gap-2 text-xs font-mono">
            <Twitter size={14} /> UPDATES
          </button>
          <div className="h-4 w-px bg-zinc-800" />
          <button className="px-4 py-1.5 rounded-full border border-zinc-800 text-[10px] font-bold tracking-widest text-zinc-400 hover:bg-white hover:text-black transition-all">
            STAY TUNED
          </button>
        </div>
      </motion.header>

      {/* Main Content Side-by-Side */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Game (Occupies center visually) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-8 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-4"
        >
          <div className="sticky top-12 flex flex-col gap-8">
            <MusicPlayer />
            
            {/* Legend / Info Card */}
            <div className="bg-zinc-900/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 font-mono text-[10px] text-zinc-500 leading-relaxed uppercase tracking-wider">
              <div className="flex items-center gap-2 mb-4 text-zinc-300 font-bold border-b border-zinc-800 pb-2">
                <ExternalLink size={12} />
                SYSTEM LOGS
              </div>
              <div className="space-y-2">
                <p><span className="text-cyan-500/50 mr-2">[OK]</span> UI KERNEL INITIALIZED</p>
                <p><span className="text-cyan-500/50 mr-2">[OK]</span> NEURAL BEAT ENGINE ACTIVE</p>
                <p><span className="text-magenta-500/50 mr-2">[!]</span> GRID OVERLOAD DETECTED</p>
                <p><span className="text-zinc-700 mr-2">[..]</span> WAITING FOR INPUT...</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 w-full max-w-6xl pb-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-600 font-mono text-[10px] tracking-[0.2em] relative z-10">
        <p>© 2026 NEON RHYTHM PROTOCOL</p>
        <div className="flex gap-8">
          <span className="hover:text-cyan-500 cursor-crosshair transition-colors uppercase">Data Integrity 99.9%</span>
          <span className="hover:text-magenta-500 cursor-crosshair transition-colors uppercase">Latency 2.4ms</span>
        </div>
      </footer>
    </div>
  );
}

