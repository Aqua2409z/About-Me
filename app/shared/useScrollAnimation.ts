'use client';

import { useEffect, type RefObject } from 'react';

type Animation = typeof import('./scroll-animation');

export type ScrollAnimation<T extends HTMLElement> = (
  element: T, animation: Animation
) => void | (() => void);

export function useScrollAnimation<T extends HTMLElement>(
  ref: RefObject<T>,
  setup: ScrollAnimation<T>,
  query = '(prefers-reduced-motion: no-preference)',
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = window.matchMedia(query);
    let generation = 0;
    let context: ReturnType<Animation['gsap']['context']> | undefined;

    function update() {
      const current = ++generation;
      context?.revert();
      context = undefined;
      if (!media.matches || !el) return;
      void import('./scroll-animation').then((animation) => {
        if (current === generation) {
          context = animation.gsap.context(() => setup(el, animation), el);
        }
      });
    }

    update();
    media.addEventListener('change', update);
    return () => {
      generation++;
      media.removeEventListener('change', update);
      context?.revert();
    };
  }, [ref, setup, query]);
}
