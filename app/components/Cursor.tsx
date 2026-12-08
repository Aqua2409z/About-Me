'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

type Mode = 'default' | 'view' | 'link';
type CursorCtx = { set: (m: Mode) => void };
const Ctx = createContext<CursorCtx | null>(null);

export function useCursor() { return useContext(Ctx); }

export default function CursorProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('default');
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const onMove = (event: MouseEvent) => {
      document.documentElement.classList.add('has-cursor');
      const transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
      if (dotRef.current) dotRef.current.style.transform = transform;
      if (labelRef.current) labelRef.current.style.transform = transform;
    };
    function update() {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      if (media.matches) window.addEventListener('mousemove', onMove);
    }
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  const label =
    mode === 'view' ? 'VIEW' :
    mode === 'link' ? 'OPEN' : '';

  return (
    <Ctx.Provider value={{ set: setMode }}>
      <div
        ref={dotRef}
        className={`cursor${mode !== 'default' ? ' cursor--big' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={labelRef}
        className={`cursor__label${mode !== 'default' ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        {label}
      </div>
      {children}
    </Ctx.Provider>
  );
}
