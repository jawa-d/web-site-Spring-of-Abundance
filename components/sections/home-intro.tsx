'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export function HomeIntro({ label, continueLabel }: { label: string; continueLabel: string }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    if (!video || !('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .5) {
        video.pause();
      } else if (!started && !motion.matches && video.paused) {
        started = true;
        void video.play().catch(() => {});
      }
    }, { threshold: .5 });
    const pauseForReducedMotion = () => { if (motion.matches) video.pause(); };
    observer.observe(video);
    motion.addEventListener('change', pauseForReducedMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', pauseForReducedMotion);
    };
  }, []);

  return <section className="home-intro" aria-label={label}>
    <video ref={player} aria-label={label} src="/videos/home-intro.mp4" poster="/videos/home-intro.webp"
      width={464} height={832} muted playsInline controls preload="metadata" />
    <a className="home-intro-continue" href="#home">{continueLabel}<ArrowDown size={16} aria-hidden="true" /></a>
  </section>;
}
