'use client';

export default function MagneticButton({ children, strength = 0.35 }: {
  children: React.ReactNode;
  strength?: number;
}) {
  return (
    <span className="magnetic-button" onPointerMove={(event) => {
      if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    }} onPointerLeave={(event) => { event.currentTarget.style.transform = ''; }}>
      {children}
    </span>
  );
}
