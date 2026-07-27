'use client';

import { motion } from 'framer-motion';
import { technologies } from '@/lib/data';

export default function Technologies() {
  return (
    <section id="technologies" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-3 block">Our Stack</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            Technology <span className="text-gradient-cyan">Wall</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A modern, battle-tested technology stack powering every solution we ship.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="group relative glass-card rounded-xl px-5 py-4 cursor-pointer"
            >
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-cyan-400/10 to-blue-500/10" />
              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="text-white font-medium text-sm md:text-base group-hover:text-cyan-400 transition-colors">
                  {tech.name}
                </span>
                <span className="text-[9px] text-slate-500 uppercase tracking-wider">{tech.category}</span>
              </div>
              <div className="absolute -inset-px rounded-xl border border-cyan-400/0 group-hover:border-cyan-400/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
