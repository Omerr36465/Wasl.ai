'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from '@/components/preloader';
import Cursor from '@/components/cursor';
import ScrollProgress from '@/components/scroll-progress';
import Navbar from '@/components/navbar';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Projects from '@/components/sections/projects';
import Technologies from '@/components/sections/technologies';
import WhyUs from '@/components/sections/why-us';
import Testimonials from '@/components/sections/testimonials';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import FloatingActions from '@/components/floating-actions';

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Technologies />
        <WhyUs />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
      <FloatingActions />
    </>
  );
}
