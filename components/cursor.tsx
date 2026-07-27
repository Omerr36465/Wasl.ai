'use client';

import { useEffect, useState } from 'react';

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId: number;
    let targetX = -100, targetY = -100;
    let ringX = -100, ringY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
    };

    const animate = () => {
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;
      setRingPos({ x: ringX, y: ringY });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest('a, button, [role="button"], input, textarea, select'));
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div
        className="cursor-dot hidden md:block"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px) scale(${hovering ? 0.5 : 1})`,
        }}
      />
      <div
        className="cursor-ring hidden md:block"
        style={{
          transform: `translate(${ringPos.x - 20}px, ${ringPos.y - 20}px) scale(${hovering ? 1.5 : 1})`,
          borderColor: hovering ? 'rgba(0,212,255,0.9)' : 'rgba(0,212,255,0.5)',
        }}
      />
    </>
  );
}
