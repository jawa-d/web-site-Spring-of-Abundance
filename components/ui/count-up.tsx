'use client';

import { useEffect, useRef } from 'react';

export function CountUp({ locale, value, compact }: { locale: string; value: number; compact?: boolean }) {
  const output = useRef<HTMLSpanElement>(null);
  const language = locale === 'ar' ? 'ar-IQ-u-nu-arab' : 'en';
  const options = compact ? { notation: 'compact', compactDisplay: 'long' } as const : undefined;
  const final = new Intl.NumberFormat(language, options).format(value);

  useEffect(() => {
    const element = output.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const format = new Intl.NumberFormat(language, compact ? { notation: 'compact', compactDisplay: 'long' } : undefined);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function animate(now: number) {
        const progress = motion.matches ? 1 : Math.min((now - start) / 800, 1);
        if (element) element.textContent = format.format(Math.round(value * (1 - (1 - progress) ** 2)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    }, { threshold: .7 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [compact, language, value]);

  return <><span className="sr-only">{final}</span><span ref={output} aria-hidden="true">{final}</span></>;
}
