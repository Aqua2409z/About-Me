'use client';

import { useCurtain } from '../components/PageCurtain';

type SectionLinkProps = {
  section: 'top' | 'work' | 'about' | 'contact';
  children: React.ReactNode;
  className?: string;
};

export default function SectionLink({ section, children, className }: SectionLinkProps) {
  const curtain = useCurtain();

  return (
    <a href={`#${section}`} className={className} onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      curtain.transition(() => {
        if (location.hash !== `#${section}`) history.pushState(null, '', `#${section}`);
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      }, section.toUpperCase());
    }}>
      {children}
    </a>
  );
}
