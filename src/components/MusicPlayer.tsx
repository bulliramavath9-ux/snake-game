import React, { useState } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2, ListMusic } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35); // Dummy progress

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between text-zinc-500 uppercase text-[10px] font-mono tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
          {isPlaying ? 'Now Playing' : 'Paused'}
        </div>
        <div className="flex items-center gap-2">
          <ListMusic size={12} />
          {currentTrackIndex + 1}/{TRACKS.length}
        </div>
      </div>

      {/* Album Art */}
      <div className="relative aspect-square w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
            className="w-full h-full rounded-2xl flex items-center justify-center relative overflow-hidden group"
            style={{ 
              background: `linear-gradient(135deg, ${currentTrack.color}33 0%, ${currentTrack.color}11 100%)`,
              border: `1px solid ${currentTrack.color}44`
            }}
          >
            {/* Visualizer bars background */}
            <div className="absolute inset-0 flex items-end justify-center gap-1 p-8 opacity-20">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: isPlaying ? [10, Math.random() * 80 + 20, 10] : 10 }}
                  transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                  className="w-full rounded-t-full"
                  style={{ backgroundColor: currentTrack.color }}
                />
              ))}
            </div>

            <Music 
              size={80} 
              className="relative z-10 transition-transform duration-700 group-hover:scale-110" 
              style={{ color: currentTrack.color, filter: `drop-shadow(0 0 20px ${currentTrack.color})` }} 
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-bold text-white tracking-tight truncate">{currentTrack.title}</h3>
        <p className="text-zinc-500 font-mono text-sm">{currentTrack.artist}</p>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-2">
        <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden cursor-pointer group">
          <motion.div 
            className="h-full relative"
            style={{ backgroundColor: currentTrack.color, width: `${progress}%` }}
            animate={{ opacity: isPlaying ? 1 : 0.6 }}
          >
            <div 
              className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: currentTrack.color, boxShadow: `0 0 10px ${currentTrack.color}` }}
            />
          </motion.div>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-500">
          <span>{formatTime((currentTrack.duration * progress) / 100)}</span>
          <span>{formatTime(currentTrack.duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button className="p-2 text-zinc-500 hover:text-white transition-colors">
          <Volume2 size={18} />
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="p-2 text-zinc-400 hover:text-white transition-all active:scale-90"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg group relative overflow-hidden"
            style={{ backgroundColor: currentTrack.color }}
          >
             <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            {isPlaying ? (
              <Pause size={28} className="translate-x-0" fill="black" />
            ) : (
              <Play size={28} className="translate-x-0.5" fill="black" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="p-2 text-zinc-400 hover:text-white transition-all active:scale-90"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        <button className="p-2 text-zinc-500 hover:text-white transition-colors font-mono text-[10px] border border-zinc-800 rounded px-2">
          HQ
        </button>
      </div>
    </div>
  );
};
