'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Globe, ArrowUp, MapPin } from 'lucide-react';

const footerLinks = {
  Services: ['Enterprise Software', 'AI Solutions', 'Cloud Services', 'Cybersecurity', 'Managed IT', 'IoT Solutions'],
  Company: ['About Us', 'Projects', 'Technologies', 'Why Choose Us', 'Testimonials', 'Contact'],
  Resources: ['Case Studies', 'Whitepapers', 'Documentation', 'Support', 'Careers', 'Partners'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 lg:px-16 pt-16 pb-8">
        {/* Top */}
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 opacity-80" />
                <div className="absolute inset-0.5 rounded-lg bg-[#020408] flex items-center justify-center">
                  <span className="font-orbitron text-cyan-400 font-bold text-lg">W</span>
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-orbitron text-white font-bold text-lg tracking-wider">WASLTECH</span>
                <span className="text-[9px] text-cyan-400/70 tracking-[0.25em] uppercase">Future Technology</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Digital Transformation • AI Solutions • Enterprise Technology • Cloud Computing • Cybersecurity
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:info@wasltech.sa" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                <Mail className="w-4 h-4 text-cyan-400" /> info@wasltech.sa
              </a>
              <a href="tel:+966567585892" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                <Phone className="w-4 h-4 text-cyan-400" /> +966 567585892
              </a>
              <a href="https://wasltech.sa" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                <Globe className="w-4 h-4 text-cyan-400" /> wasltech.sa
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-400" /> Riyadh, Saudi Arabia
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center md:text-left">
            <p>Copyright © 2026 WaslTech. All Rights Reserved.</p>
            <p className="mt-1">Powered by WaslTech.</p>
          </div>

          <button
            onClick={scrollTop}
            className="group flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors"
            aria-label="Back to top"
          >
            Back to Top
            <span className="w-9 h-9 rounded-full glass flex items-center justify-center group-hover:border-cyan-400/30 transition-colors">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      {/* Animated bottom glow line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent origin-left"
      />
    </footer>
  );
}
