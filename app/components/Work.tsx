'use client';
import { useRef } from 'react';
import { useScrollAnimation, type ScrollAnimation } from '../shared/useScrollAnimation';
import WorkCard, { Project } from './WorkCard';
import { AloFinance, KhoaType, NhipCafe } from './WorkVisuals';

const projects: Project[] = [
  {
    n: '01',
    tag: 'UI · Team Project',
    title: 'AI Study Hub — MindSpace',
    year: '2026',
    image: { src: '/projects/ai-study-hub.webp', alt: 'Trang chủ MindSpace của AI Study Hub với các nhân vật minh họa' },
    link: 'https://github.com/SWP-TEAM-4/AI-Study-Hub',
  },
  {
    n: '02',
    tag: 'UI Design',
    title: 'Alo Finance — Mobile App',
    year: '2026',
    visual: AloFinance,
  },
  {
    n: '03',
    tag: 'Poster · Gradient',
    title: 'Today’s Poster — Vibrant Series',
    year: '2025',
    image: { src: '/projects/vibrant-poster.webp', alt: 'Poster Vibrant Series với các dải màu chuyển sắc' },
  },
  {
    n: '04',
    tag: 'Type Design',
    title: 'Khoa Type — Personal',
    year: '2025',
    visual: KhoaType,
  },
  {
    n: '05',
    tag: 'Visual Identity',
    title: 'Nhịp Café — Local',
    year: '2024',
    visual: NhipCafe,
  },
];

const animateTrack: ScrollAnimation<HTMLDivElement> = (pin, { gsap }) => {
  const track = pin.querySelector<HTMLElement>('.work__track');
  if (!track) return;
  const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth + 40);
  gsap.set(pin, { overflow: 'hidden' });
  gsap.to(track, {
    x: () => -distance(), ease: 'none',
    scrollTrigger: {
      trigger: pin, start: 'top top', end: () => '+=' + distance(),
      scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
    },
  });
};

export default function Work() {
  const pinRef = useRef<HTMLDivElement>(null);
  useScrollAnimation(pinRef, animateTrack, '(min-width: 901px) and (prefers-reduced-motion: no-preference)');

  return (
    <section className="work" id="work">
      <div className="work__intro">
        <h2 className="work__title">
          Selected<span>Work</span>
        </h2>
        <div className="work__count">
          Featured Projects
          <b>05</b>
        </div>
      </div>
      <div className="work__pin" ref={pinRef}>
        <div className="work__track">
          {projects.map((p) => <WorkCard key={p.n} project={p} />)}
        </div>
      </div>
    </section>
  );
}
