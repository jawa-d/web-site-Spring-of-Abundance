'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize, Play, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { Reveal } from '@/components/ui/reveal';

type Clip = { src: string; mime: string; poster: string; width: number; height: number; seconds: number; title: string };
type Labels = {
  featured: string; more: string; play: string; previous: string; next: string;
  close: string; speed: string; fullscreen: string; unavailable: string;
};

function duration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function VideoCard({ clip, onOpen, playLabel }: {
  clip: Clip; onOpen: (button: HTMLButtonElement) => void; playLabel: string;
}) {
  return <button type="button" className="video-card" aria-label={`${playLabel} · ${clip.title} · ${duration(clip.seconds)}`}
    onClick={event => onOpen(event.currentTarget)}>
    <span className="video-frame">
      <Image key={clip.poster} src={clip.poster} alt="" fill sizes="(min-width: 650px) 252px, 225px" />
      <span className="video-play"><Play size={24} fill="currentColor" aria-hidden="true" /></span>
      <bdi className="video-duration" dir="ltr">{duration(clip.seconds)}</bdi>
    </span>
    <span className="video-card-title">{clip.title}</span>
  </button>;
}

export function VideoCarousel({ videos, labels, rtl }: { videos: Clip[]; labels: Labels; rtl: boolean }) {
  const [featured, ...others] = videos;
  const [slide, setSlide] = useState(0);
  const [selection, setSelection] = useState<Clip | null>(null);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const Previous = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (selection && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selection]);

  function move(step: number) {
    if (others.length > 1) setSlide(index => (index + step + others.length) % others.length);
  }

  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move((event.key === 'ArrowRight') !== rtl ? 1 : -1);
  }

  function handleSwipe(event: TouchEvent) {
    if (!swipe.current || !event.changedTouches[0]) return;
    const dx = event.changedTouches[0].clientX - swipe.current.x;
    const dy = event.changedTouches[0].clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    suppressClickUntil.current = performance.now() + 400;
    move((dx < 0) !== rtl ? 1 : -1);
  }

  function open(clip: Clip, button: HTMLButtonElement) {
    opener.current = button;
    setFailed(false);
    setSelection(clip);
  }

  function close() {
    player.current?.pause();
    setSelection(null);
    opener.current?.focus();
  }

  function fullscreen() {
    const video = player.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen && document.fullscreenEnabled) {
      void video.requestFullscreen().catch(() => {});
    } else {
      video?.webkitEnterFullscreen?.();
    }
  }

  if (!featured) return null;

  return <>
    <Reveal className="video-layout">
      <div>
        <h3>{labels.featured}</h3>
        <VideoCard clip={featured} playLabel={labels.play} onOpen={button => open(featured, button)} />
      </div>
      {others.length > 0 && <div className="video-carousel" role="group" aria-label={labels.more} onKeyDown={navigate}>
        <h3>{labels.more}</h3>
        <div className="video-slide" onTouchStart={event => {
          suppressClickUntil.current = 0;
          const point = event.touches[0];
          swipe.current = point ? { x: point.clientX, y: point.clientY } : null;
        }} onTouchEnd={handleSwipe} onTouchCancel={() => { swipe.current = null; }} onClickCapture={event => {
          if (event.detail === 0 || performance.now() >= suppressClickUntil.current) return;
          event.stopPropagation();
        }}>
          <VideoCard clip={others[slide]} playLabel={labels.play} onOpen={button => open(others[slide], button)} />
        </div>
        {others.length > 1 && <div className="video-navigation">
          <button type="button" aria-label={labels.previous} onClick={() => move(-1)}><Previous size={20} /></button>
          <div className="video-dots">
            {others.map((clip, index) => <button key={clip.src} type="button" aria-label={clip.title}
              aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} />)}
          </div>
          <button type="button" aria-label={labels.next} onClick={() => move(1)}><Next size={20} /></button>
        </div>}
        <span className="sr-only" aria-live="polite">{others[slide].title}</span>
      </div>}
    </Reveal>
    <dialog ref={dialog} className="video-dialog" aria-labelledby="video-dialog-title" onClose={close}
      onCancel={() => player.current?.pause()} onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      {selection && <div className="video-dialog-body">
        <div className="video-dialog-header">
          <h3 id="video-dialog-title">{selection.title}</h3>
          <button type="button" aria-label={labels.close} onClick={() => { player.current?.pause(); dialog.current?.close(); }}><X size={22} /></button>
        </div>
        <video ref={player} controls playsInline preload="metadata" poster={selection.poster}
          width={selection.width} height={selection.height} onError={() => setFailed(true)}>
          <source src={selection.src} type={selection.mime} onError={() => setFailed(true)} />
        </video>
        {failed && <p role="alert">{labels.unavailable}</p>}
        <div className="video-dialog-actions">
          <label>{labels.speed} <select defaultValue="1" onChange={event => {
            if (player.current) player.current.playbackRate = Number(event.currentTarget.value);
          }}>
            {[0.5, 1, 1.25, 1.5, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
          </select></label>
          <button type="button" onClick={fullscreen}>
            <Maximize size={18} aria-hidden="true" /> {labels.fullscreen}
          </button>
        </div>
      </div>}
    </dialog>
  </>;
}
