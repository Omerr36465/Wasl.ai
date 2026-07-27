'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Globe } from 'lucide-react';
import { services } from '@/lib/data';

const navLinks: { label: string; href: string; mega?: boolean }[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services', mega: true },
  { label: 'Projects', href: '#projects' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'AR'>('EN');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setMegaOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass border-b border-white/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => handleNav('#home')} className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0.5 rounded-lg bg-[#020408] flex items-center justify-center">
                <span className="font-orbitron text-cyan-400 font-bold text-lg">W</span>
              </div>
              <div className="absolute inset-0 rounded-lg blur-md bg-cyan-400/30 group-hover:bg-cyan-400/50 transition-colors -z-10" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-orbitron text-white font-bold text-lg tracking-wider">WASLTECH</span>
              <span className="text-[9px] text-cyan-400/70 tracking-[0.25em] uppercase">Future Technology</span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.mega && setMegaOpen(true)}
                onMouseLeave={() => link.mega && setMegaOpen(false)}
              >
                <button
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-cyan-400 group-hover:w-1/2 transition-all duration-300" />
                </button>

                {/* Mega menu */}
                {link.mega && (
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[640px] glass-card rounded-2xl p-6"
                      >
                        <div className="grid grid-cols-2 gap-2">
                          {services.slice(0, 12).map((s) => (
                            <button
                              key={s.id}
                              onClick={() => handleNav('#services')}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-cyan-400/5 transition-colors text-left group/item"
                            >
                              <div className="mt-0.5 w-8 h-8 rounded-md bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                                <s.icon className="w-4 h-4 text-cyan-400" />
                              </div>
                              <div>
                                <div className="text-sm text-white font-medium group-hover/item:text-cyan-400 transition-colors">{s.title}</div>
                                <div className="text-xs text-slate-500 line-clamp-1">{s.description}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === 'EN' ? 'AR' : 'EN')}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-lg glass text-xs text-slate-300 hover:text-cyan-400 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang}
            </button>

            <button
              onClick={() => handleNav('#contact')}
              className="hidden md:inline-flex btn-primary px-5 py-2.5 rounded-lg text-sm"
            >
              Get Started
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[#020408]/95 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm glass border-l border-cyan-400/10 p-6 pt-24 overflow-y-auto"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNav(link.href)}
                    className="text-left py-3 px-4 rounded-lg text-slate-200 hover:bg-cyan-400/10 hover:text-cyan-400 transition-colors text-lg font-medium border-b border-white/5"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a href="tel:+966567585892" className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors">
                  <Phone className="w-4 h-4 text-cyan-400" /> +966 567585892
                </a>
                <a href="mailto:info@wasltech.sa" className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition-colors">
                  <Mail className="w-4 h-4 text-cyan-400" /> info@wasltech.sa
                </a>
                <button
                  onClick={() => handleNav('#contact')}
                  className="btn-primary px-5 py-3 rounded-lg text-sm mt-2"
                >
                  Let&apos;s Build the Future Together
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
