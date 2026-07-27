'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Cpu, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';

const Hero3D = dynamic(() => import('../hero-3d'), { ssr: false, loading: () => null });

const techBadges = ['AI', 'Cloud', 'Cybersecurity', 'IoT', 'ERP', 'Data Analytics', 'Networking'];
const clientLogos = ['ARAMCO', 'STC', 'SABIC', 'NEOM', 'MAADEN', 'PIF', 'TASNEE', 'SAUDIA'];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const [typed, setTyped] = useState('');
  const fullText = 'Digital Transformation • AI Solutions • Enterprise Technology';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen w-full overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <Hero3D />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020408]/40 via-transparent to-[#020408]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020408]/60 via-transparent to-[#020408]/60" />
        <div
          className="absolute inset-0 opacity-30 animate-aurora"
          style={{
            background: 'linear-gradient(120deg, transparent 30%, rgba(0,212,255,0.08) 50%, transparent 70%)',
            backgroundSize: '200% 200%',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass-card rounded-full px-5 py-2 mb-8 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-xs text-cyan-300 tracking-wider uppercase">Saudi Arabia • Future Technology Partner</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-[1.05]"
        >
          <span className="text-gradient-white-cyan">WASLTECH</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-cyan-400/80 text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-mono h-5"
        >
          {typed}
          <span className="inline-block w-[2px] h-4 bg-cyan-400 ml-0.5 animate-pulse" />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="max-w-2xl text-slate-300 text-lg md:text-xl leading-relaxed mb-10"
        >
          We engineer <span className="text-cyan-400 font-semibold">digital transformation</span>,{' '}
          <span className="text-cyan-400 font-semibold">AI solutions</span>, and{' '}
          <span className="text-cyan-400 font-semibold">enterprise technology</span> for organizations operating at a global scale.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-4 rounded-xl text-base inline-flex items-center gap-2 group"
          >
            Let&apos;s Build the Future Together
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost px-8 py-4 rounded-xl text-base inline-flex items-center gap-2"
          >
            <Cpu className="w-5 h-5" />
            Explore Services
          </button>
        </motion.div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 max-w-2xl mb-16"
        >
          {techBadges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6 + i * 0.08 }}
              className="glass px-3 py-1.5 rounded-full text-xs text-slate-300 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-cyan-400/60 tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-400 to-transparent" />
      </motion.div>

      {/* Client logos strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 z-10 pb-6 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-[10px] text-slate-500 tracking-[0.3em] uppercase mb-4">Trusted by industry leaders</p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-60">
            {clientLogos.map((logo) => (
              <span key={logo} className="font-orbitron text-slate-400 text-sm tracking-wider hover:text-cyan-400 transition-colors">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
