'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export type GalleryPhoto = { src: string; width: number; height: number; alt: string; category: string };
type Labels = { title: string; all: string; previous: string; next: string; close: string; fullscreen: string };

export function PhotoGallery({ photos, categories, labels, rtl }: {
  photos: GalleryPhoto[];
  categories: Record<string, string>;
  labels: Labels;
  rtl: boolean;
}) {
  const [filter, setFilter] = useState('');
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const visible = filter ? photos.filter(photo => photo.category === filter) : photos;
  const selected = active === null ? undefined : visible[active];
  const Previous = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (active !== null && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [active]);

  function move(step: number) {
    setActive(index => index === null ? null : (index + step + visible.length) % visible.length);
  }

  return <>
    <div className="gallery-filters" role="group" aria-label={labels.title}>
      {Object.entries({ '': labels.all, ...categories }).map(([key, label]) =>
        <button key={key} type="button" aria-pressed={key === filter} onClick={() => setFilter(key)}>{label}</button>
      )}
    </div>
    <p className="gallery-count" aria-live="polite">{visible.length} {rtl ? 'صورة' : 'photos'}</p>
    <div className="gallery-masonry" key={filter}>
      {visible.map((photo, index) => <button key={photo.src} type="button" className="gallery-tile" aria-label={photo.alt} onClick={event => {
        trigger.current = event.currentTarget;
        setActive(index);
      }}>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 1100px) 23vw, (min-width: 680px) 31vw, (min-width: 440px) 45vw, 90vw" />
        <span>{photo.alt}</span>
      </button>)}
    </div>
    <dialog ref={dialog} className="gallery-dialog" aria-label={labels.title} data-expanded={expanded}
      onClose={() => { setActive(null); setExpanded(false); trigger.current?.focus(); }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move((event.key === 'ArrowRight') !== rtl ? 1 : -1);
      }}>
      {selected && <div className="gallery-dialog-content">
        <div className="gallery-toolbar">
          <button type="button" aria-label={labels.close} onClick={() => dialog.current?.close()}><X /></button>
          <button type="button" aria-label={labels.fullscreen} aria-pressed={expanded} onClick={() => setExpanded(value => !value)}><Maximize /></button>
        </div>
        <figure className="gallery-figure">
          <Image key={selected.src} src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} sizes="100vw" loading="eager" />
          <figcaption aria-live="polite">{selected.alt} <bdi>{(active ?? 0) + 1} / {visible.length}</bdi></figcaption>
        </figure>
        <div className="gallery-controls">
          <button type="button" aria-label={labels.previous} disabled={visible.length < 2} onClick={() => move(-1)}><Previous /></button>
          <button type="button" aria-label={labels.next} disabled={visible.length < 2} onClick={() => move(1)}><Next /></button>
        </div>
      </div>}
    </dialog>
  </>;
}
