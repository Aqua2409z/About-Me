'use client';
import { useEffect, useRef } from 'react';

export default function Progress() {
  const fillRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <div className="progress">
      <div ref={fillRef} className="progress__fill" />
    </div>
  );
}
