import React, { useRef, useEffect } from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';
import { GRID_SIZE } from '../constants';
import { Trophy, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { gameState, resetGame } = useSnakeGame();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff0055';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff0055';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * size + size / 2,
      gameState.food.y * size + size / 2,
      size / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    gameState.snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00f2ff' : '#00a3ad';
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = isHead ? '#00f2ff' : '#00a3ad';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * size + padding,
        segment.y * size + padding,
        size - padding * 2,
        size - padding * 2
      );
    });

    // Reset shadow for performance
    ctx.shadowBlur = 0;
  }, [gameState]);

  return (
    <div className="relative flex flex-col items-center gap-6 p-8 bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between w-full px-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span className="text-2xl font-mono font-bold tracking-tighter text-white">
            {gameState.score.toString().padStart(6, '0')}
          </span>
        </div>
        <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
          Level: {Math.floor(gameState.score / 100) + 1}
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-xl border-2 border-zinc-800 shadow-[0_0_50px_-12px_rgba(0,242,255,0.2)] transition-shadow duration-500 group-hover:shadow-[0_0_60px_-12px_rgba(0,242,255,0.4)]"
        />
        
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-xl"
            >
              <h2 className="text-4xl font-bold text-white mb-2 tracking-tighter">GAME OVER</h2>
              <p className="text-zinc-400 mb-6 font-mono">Final Score: {gameState.score}</p>
              <button
                onClick={resetGame}
                className="flex items-center gap-2 px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all active:scale-95"
              >
                <RefreshCw className="w-4 h-4" />
                RETRY
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 w-full max-w-[200px] text-zinc-500">
         <div className="col-start-2 border border-zinc-800 rounded p-1 flex justify-center">↑</div>
         <div className="col-start-1 row-start-2 border border-zinc-800 rounded p-1 flex justify-center">←</div>
         <div className="col-start-2 row-start-2 border border-zinc-800 rounded p-1 flex justify-center">↓</div>
         <div className="col-start-3 row-start-2 border border-zinc-800 rounded p-1 flex justify-center">→</div>
      </div>
    </div>
  );
};
