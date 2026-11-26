'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';

export function MobileMenu({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  function followLink(event: MouseEvent<HTMLElement>) {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !disclosure.current) return;
    const target = document.getElementById(link.hash.slice(1));
    disclosure.current.open = false;
    requestAnimationFrame(() => target?.focus({ preventScroll: true }));
  }

  return <details className="mobile-menu" ref={disclosure} onKeyDown={event => {
    if (event.key === 'Escape' && event.currentTarget.open) {
      event.currentTarget.open = false;
      toggle.current?.focus();
    }
  }} onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      event.currentTarget.open = false;
    }
  }}>
    <summary ref={toggle} className="menu-toggle"><span className="sr-only">{label}</span>{icon}</summary>
    <nav aria-label={label} onClick={followLink}>{children}</nav>
  </details>;
}
