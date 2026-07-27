'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Globe, Send, MapPin, Clock, CheckCircle2, Sparkles } from 'lucide-react';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'info@wasltech.sa', href: 'mailto:info@wasltech.sa' },
  { icon: Phone, label: 'Phone', value: '+966 567585892', href: 'tel:+966567585892' },
  { icon: Globe, label: 'Website', value: 'wasltech.sa', href: 'https://wasltech.sa' },
];

const socials = [
  { name: 'LinkedIn', href: '#', d: 'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.84v2.18h.05c.53-1 1.84-2.18 3.78-2.18 4.04 0 4.79 2.66 4.79 6.12V24h-4v-7.06c0-1.68-.03-3.84-2.34-3.84-2.34 0-2.7 1.83-2.7 3.72V24h-4V8z' },
  { name: 'X', href: '#', d: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.5 3.24H4.31L17.61 20.65z' },
  { name: 'GitHub', href: '#', d: 'M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z' },
];

// Simplified world map dot grid (Saudi Arabia highlighted)
function WorldMap() {
  const cols = 60;
  const rows = 30;
  // Saudi Arabia approx grid region: rows 10-14, cols 32-40
  const isSaudi = (r: number, c: number) => r >= 10 && r <= 14 && c >= 32 && c <= 40;

  const dots: { x: number; y: number; saudi: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // crude landmass mask: skip some regions to suggest continents
      const isLand =
        (r > 4 && r < 22 && c > 8 && c < 52) || // eurasia/africa
        (r > 6 && r < 14 && c > 4 && c < 14) || // americas
        (r > 14 && r < 22 && c > 4 && c < 12);
      if (isLand && Math.random() > 0.35) {
        dots.push({ x: (c / cols) * 100, y: (r / rows) * 100, saudi: isSaudi(r, c) });
      }
    }
  }

  return (
    <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden glass-card p-4">
      <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y / 2}
            r={d.saudi ? 0.6 : 0.25}
            fill={d.saudi ? '#00d4ff' : '#1e3a5f'}
            opacity={d.saudi ? 1 : 0.5}
          >
            {d.saudi && (
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" begin={`${i * 0.05}s`} />
            )}
          </circle>
        ))}
        {/* Saudi pin */}
        <g>
          <circle cx="36" cy="11.5" r="1.2" fill="#00d4ff">
            <animate attributeName="r" values="1.2;2;1.2" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="36" cy="11.5" r="2" fill="none" stroke="#00d4ff" strokeWidth="0.2">
            <animate attributeName="r" values="2;5;2" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
          </circle>
          <text x="36" y="9" fill="#00d4ff" fontSize="1.5" textAnchor="middle" className="font-orbitron">SAUDI ARABIA</text>
        </g>
      </svg>
      <div className="absolute bottom-3 left-3 flex items-center gap-2 text-[10px] text-slate-400">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> WaslTech HQ • Riyadh
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Valid email required';
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    // Simulated send (EmailJS would be wired here in production)
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', company: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-xs tracking-[0.3em] uppercase mb-3 block">Get In Touch</span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Build the <span className="text-gradient-cyan">Future Together</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Reach out to start your digital transformation. Our team responds within one business day.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: contact info + map */}
          <div className="space-y-6">
            {/* Quick action buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a href="tel:+966567585892" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <Phone className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">Call Now</span>
              </a>
              <a href="mailto:info@wasltech.sa" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">Send Email</span>
              </a>
              <a href="https://wa.me/966567585892" target="_blank" rel="noopener noreferrer" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <MessageCircle className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">WhatsApp</span>
              </a>
              <a href="mailto:info@wasltech.sa?subject=Quote Request" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">Request a Quote</span>
              </a>
              <a href="mailto:info@wasltech.sa?subject=Consultation Booking" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <Send className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">Book a Consultation</span>
              </a>
              <a href="https://wasltech.sa" target="_blank" rel="noopener noreferrer" className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/40 transition-colors group">
                <Globe className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs text-slate-300">Visit Site</span>
              </a>
            </div>

            {/* Contact info cards */}
            <div className="space-y-3">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:border-cyan-400/30 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{info.label}</div>
                    <div className="text-white text-sm group-hover:text-cyan-400 transition-colors">{info.value}</div>
                  </div>
                </a>
              ))}

              <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Business Hours</div>
                  <div className="text-white text-sm">Sunday – Thursday • 8:00 AM – 5:00 PM</div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider">Location</div>
                  <div className="text-white text-sm">Riyadh, Saudi Arabia</div>
                </div>
              </div>
            </div>

            {/* World map */}
            <WorldMap />

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="w-11 h-11 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d={s.d} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-6 md:p-8"
          >
            <h3 className="font-orbitron text-xl font-bold text-white mb-6">Send us a message</h3>
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-colors"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-colors"
                  placeholder="you@company.com"
                />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Company <span className="text-slate-600 normal-case">(optional)</span></label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-colors"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={sent}
                className="btn-primary w-full px-6 py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {sent ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Message Sent
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
