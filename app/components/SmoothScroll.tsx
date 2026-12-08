'use client';
import { useEffect } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let generation = 0;
    let stop: (() => void) | undefined;

    async function update() {
      const current = ++generation;
      stop?.();
      stop = undefined;
      if (!media.matches) return;
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import('lenis'), import('../shared/scroll-animation'),
      ]);
      if (current !== generation) return;
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }

    void update();
    media.addEventListener('change', update);
    return () => {
      generation++;
      media.removeEventListener('change', update);
      stop?.();
    };
  }, []);

  return <>{children}</>;
}
