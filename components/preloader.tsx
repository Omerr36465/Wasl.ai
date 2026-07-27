'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setHidden(true), 400);
      }
      setProgress(Math.min(p, 100));
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`preloader ${hidden ? 'hidden' : ''}`}>
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20" />
          <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" style={{ animationDuration: '1s' }} />
          <div className="absolute inset-2 rounded-full border-b-2 border-blue-500 animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-orbitron text-cyan-400 text-2xl font-bold animate-glow-pulse">W</span>
          </div>
        </div>
        <div className="text-center">
          <div className="font-orbitron text-white text-xl tracking-[0.3em] mb-2">WASLTECH</div>
          <div className="text-cyan-400/60 text-xs tracking-[0.2em]">INITIALIZING SYSTEMS</div>
        </div>
        <div className="w-64 h-[2px] bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-200"
            style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(0,212,255,0.8)' }}
          />
        </div>
        <div className="font-mono text-cyan-400/70 text-xs">{Math.floor(progress)}%</div>
      </div>
    </div>
  );
}
