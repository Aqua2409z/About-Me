'use client';
import { useRef } from 'react';
import { useScrollAnimation, type ScrollAnimation } from '../shared/useScrollAnimation';
import dynamic from 'next/dynamic';
import MagneticButton from '../shared/MagneticButton';
import SectionLink from '../shared/section-link';

const WallColumns = dynamic(() => import('./HeroWall'), { ssr: false });

const animateHero: ScrollAnimation<HTMLElement> = (root, { gsap }) => {
  const observer = new IntersectionObserver(([entry]) => {
    root.toggleAttribute('data-offscreen', !entry.isIntersecting);
  });
  observer.observe(root);
  let removePointerListener: (() => void) | undefined;
  const mouseEl = root.querySelector('.wall__mouse');
  const scrollEl = root.querySelector('.wall__scroll');

  // Scroll: wall flattens + zooms, content drifts up and fades
  gsap.to(scrollEl, {
    rotationX: 14, scale: 1.12, yPercent: -6, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 1 },
  });
  gsap.to('.hero3d__content', {
    yPercent: -22, opacity: 0, ease: 'none',
    scrollTrigger: { trigger: root, start: 'top top', end: '75% top', scrub: 1 },
  });

  // Mouse: gentle tilt of the whole wall + counter-parallax on content
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const rx = gsap.quickTo(mouseEl, 'rotationX', { duration: 1.4, ease: 'power3.out' });
    const ry = gsap.quickTo(mouseEl, 'rotationY', { duration: 1.4, ease: 'power3.out' });
    const cx = gsap.quickTo('.hero3d__content', 'x', { duration: 1.2, ease: 'power3.out' });
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rx(-ny * 6);
      ry(nx * 8);
      cx(nx * -16);
    };
    root.addEventListener('mousemove', onMove);
    removePointerListener = () => root.removeEventListener('mousemove', onMove);
  }
  return () => {
    observer.disconnect();
    removePointerListener?.();
  };
};

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollAnimation(rootRef, animateHero);

  return (
    <section ref={rootRef} className="hero3d" id="top">
      <div className="wall__viewport" aria-hidden="true">
        <div className="wall__mouse">
          <div className="wall__scroll"><WallColumns /></div>
        </div>
      </div>
      <div className="hero3d__vignette" aria-hidden="true" />

      <div className="hero3d__content">
        <div className="motion__pill">UI · UX · Design Student</div>
        <h1 className="motion__title">
          <span className="line">ANH </span>
          <span className="line">KHOA</span>
        </h1>
        <p className="hero3d__sub">
          Sinh viên năm 3 thiết kế <b>UI/UX</b> &amp; <b>brand identity</b>, sống ở TP.HCM.
        </p>
        <div className="hero3d__cta">
          <MagneticButton>
            <SectionLink section="work" className="btn btn--primary">
              Xem dự án <span aria-hidden="true">↓</span>
            </SectionLink>
          </MagneticButton>
          <MagneticButton>
            <SectionLink section="contact" className="btn btn--ghost">
              Liên hệ
            </SectionLink>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
