'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, X, TrendingUp, Award, Users, Shield } from 'lucide-react';

const comparison = [
  { label: 'AI-First Approach', wasltech: true, typical: false },
  { label: '24/7 SOC Coverage', wasltech: true, typical: false },
  { label: 'Arabic NLP Expertise', wasltech: true, typical: false },
  { label: 'Zero-Downtime Migrations', wasltech: true, typical: false },
  { label: 'SLA-Backed Guarantees', wasltech: true, typical: true },
  { label: 'Multi-Cloud Certified', wasltech: true, typical: false },
  { label: 'Local Saudi Team', wasltech: true, typical: false },
  { label: 'Enterprise Scale', wasltech: true, typical: true },
];

const metrics = [
  { icon: Users, value: 320, suffix: '+', label: 'Enterprise Clients' },
  { icon: TrendingUp, value: 98, suffix: '%', label: 'Client Retention' },
  { icon: Shield, value: 4, suffix: 'M+', label: 'Threats Neutralized' },
  { icon: Award, value: 11, suffix: '+', label: 'Years of Excellence' },
];

function MetricCounter({ value, suffix, label, icon: Icon }: { value: number; suffix: string; label: string; icon: typeof Users }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="glass-card rounded-2xl p-6 text-center group hover:border-cyan-400/30 transition-colors">
      <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-cyan-400" />
      </div>
      <div className="font-orbitron text-3xl font-bold text-gradient-cyan mb-1">
        {Math.floor(count)}{suffix}
      </div>
      <div className="text-xs text-slate-400 uppercase tracking-wider">{label}</div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-3 block">The WaslTech Difference</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-gradient-cyan">Us</span>
          </h2>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((m) => (
            <MetricCounter key={m.label} {...m} />
          ))}
        </div>

        {/* Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-6 md:p-10 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-3 gap-4 mb-6 pb-4 border-b border-white/5">
            <div className="text-sm text-slate-400">Capability</div>
            <div className="text-center">
              <span className="font-orbitron text-cyan-400 font-bold">WaslTech</span>
            </div>
            <div className="text-center">
              <span className="text-slate-500 font-medium">Typical Provider</span>
            </div>
          </div>

          <div className="space-y-3">
            {comparison.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="grid grid-cols-3 gap-4 items-center py-2 rounded-lg hover:bg-white/[0.02] transition-colors"
              >
                <div className="text-sm text-slate-300">{row.label}</div>
                <div className="flex justify-center">
                  {row.wasltech ? (
                    <div className="w-7 h-7 rounded-full bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-cyan-400" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      <X className="w-4 h-4 text-red-400/60" />
                    </div>
                  )}
                </div>
                <div className="flex justify-center">
                  {row.typical ? (
                    <div className="w-7 h-7 rounded-full bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-cyan-400" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                      <X className="w-4 h-4 text-slate-600" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
