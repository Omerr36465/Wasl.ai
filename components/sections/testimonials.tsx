'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => paginate(1), 6000);
    return () => clearInterval(interval);
  }, [paginate]);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-3 block">Client Voices</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            What Leaders <span className="text-gradient-cyan">Say</span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto h-[360px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 80 : -80, rotateY: direction > 0 ? 15 : -15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -80 : 80, rotateY: direction > 0 ? -15 : 15 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="glass-card rounded-3xl p-8 md:p-10 absolute inset-0 flex flex-col justify-center"
            >
              <Quote className="w-10 h-10 text-cyan-400/30 mb-4" />

              <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-8">
                &ldquo;{current.content}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-cyan-400/30"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-md -z-10" />
                </div>
                <div>
                  <div className="text-white font-semibold">{current.name}</div>
                  <div className="text-xs text-cyan-400">{current.role} • {current.company}</div>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => paginate(-1)}
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-cyan-400' : 'w-2 bg-white/20'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
