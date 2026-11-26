'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({ as = 'div', children, className }: { as?: 'div' | 'dl'; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('scroll-reveal');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -28px 0px' });

    Array.from(element.children).forEach(child => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  const Element = as;
  return <Element ref={(element: HTMLElement | null) => { ref.current = element; }} className={className}>{children}</Element>;
}
