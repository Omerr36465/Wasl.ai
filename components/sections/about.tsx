'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { milestones, values, stats } from '@/lib/data';

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const display = suffix.includes('%')
    ? `${count.toFixed(2)}${suffix.replace('.', '')}`
    : `${Math.floor(count)}${suffix}`;

  return (
    <div ref={ref} className="text-center">
      <div className="font-orbitron text-3xl md:text-4xl font-bold text-gradient-cyan mb-1">
        {display}
      </div>
      <div className="text-xs text-slate-400 tracking-wider uppercase">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-3 block">About WaslTech</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            Engineering the <span className="text-gradient-cyan">Future</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Since 2015, we have been Saudi Arabia&apos;s trusted partner in digital transformation — combining human intelligence with artificial intelligence to build systems that scale globally.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
              <Counter value={s.value} suffix={s.suffix} label={s.label} />
            </div>
          ))}
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 group hover:border-cyan-400/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <v.icon className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="font-orbitron text-3xl font-bold text-white mb-2">Our Journey</h3>
          <p className="text-slate-400 text-sm">A decade of building tomorrow&apos;s infrastructure, today.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/40 via-blue-500/40 to-transparent hidden md:block" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-center ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
              >
                {/* Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 z-10 hidden md:block">
                  <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-30" />
                </div>

                <div className={`glass-card rounded-2xl p-6 w-full md:w-[45%] ${i % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <div className="font-orbitron text-cyan-400 text-2xl font-bold mb-2">{m.year}</div>
                  <h4 className="text-white font-semibold mb-1">{m.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
