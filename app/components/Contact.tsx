'use client';
import { useRef } from 'react';
import { useScrollAnimation, type ScrollAnimation } from '../shared/useScrollAnimation';
import MagneticButton from '../shared/MagneticButton';

const animateTitle: ScrollAnimation<HTMLHeadingElement> = (title, { gsap }) => {
  gsap.from(title.querySelectorAll('.line span'), {
    yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'expo.out',
    scrollTrigger: { trigger: title, start: 'top 70%' },
  });
};

export default function Contact() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useScrollAnimation(titleRef, animateTitle);

  return (
    <section className="contact" id="contact">
      <div className="eyebrow">Contact · 05</div>
      <h2 className="contact__title" ref={titleRef}>
        <span className="line"><span>Let&apos;s</span></span>
        <span className="line"><span>work together</span></span>
      </h2>

      <MagneticButton>
        <a href="mailto:anhkhoa24092005@gmail.com" className="contact__email">
          anhkhoa24092005@gmail.com
        </a>
      </MagneticButton>

      <div className="contact__grid">
        <div className="contact__block">
          <h3>Email</h3>
          <p><a href="mailto:anhkhoa24092005@gmail.com">anhkhoa24092005@gmail.com</a></p>
        </div>
        <div className="contact__block">
          <h3>Social</h3>
          <p>Instagram / @anhkhoa.studio</p>
          <p>Behance / anhkhoa</p>
          <p>Dribbble / anhkhoa</p>
        </div>
        <div className="contact__block">
          <h3>Available</h3>
          <p>Internship Q1 — Q3 2026<br />Freelance brand / UI</p>
        </div>
      </div>

      <div className="footer">
        <span>© 2026 Anh Khoa — Portfolio</span>
        <span>Made in HCMC · Next.js + GSAP</span>
      </div>
    </section>
  );
}
