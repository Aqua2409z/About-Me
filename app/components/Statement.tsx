'use client';
import { useRef } from 'react';
import { useScrollAnimation, type ScrollAnimation } from '../shared/useScrollAnimation';

const WORDS = 'Thiết kế là lắng nghe, cắt bỏ, rồi dám để lại khoảng trống đúng chỗ.'.split(/\s+/);
const HOLLOW_INDICES = new Set([1, 4]); // "là" and "cắt" become outlined

const animateWords: ScrollAnimation<HTMLDivElement> = (el, { gsap }) => {
  gsap.fromTo(el.querySelectorAll('.word > span'), { opacity: 0.15 }, {
    opacity: 1, color: 'var(--cream)', stagger: 0.08,
    scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 40%', scrub: 1 },
  });
};

export default function Statement() {
  const containerRef = useRef<HTMLDivElement>(null);
  useScrollAnimation(containerRef, animateWords);

  return (
    <section className="statement__pin">
      <div className="statement" ref={containerRef} id="statementText">
        {WORDS.map((w, i) => (
          <span key={i} className="word">
            <span className={HOLLOW_INDICES.has(i) ? 'hollow' : ''}>{w}</span>{' '}
          </span>
        ))}
      </div>
    </section>
  );
}
