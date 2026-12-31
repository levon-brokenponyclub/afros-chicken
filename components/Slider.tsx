'use client';

import { useEffect, useRef, useState } from 'react';
import { PICTURES, type PictureSlot } from '@/data/pictures';
import { prefersReducedMotion } from '@/lib/motion';
import { Icon } from './Icon';

const INTERVAL = 5000;

/** Picture slider: arrows, dots, swipe and autoplay. Using any control stops autoplay until Play is pressed. */
export function Slider({ slots, label }: { slots: PictureSlot[]; label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swiping = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false); // mouse over the pictures, or keyboard focus inside
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setPlaying(!prefersReducedMotion());
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(rootRef.current!);
    return () => observer.disconnect();
  }, []);

  const show = (i: number) => {
    const track = trackRef.current!;
    const next = (i + slots.length) % slots.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (!playing || held || !inView) return;
    const timer = setTimeout(() => show(index + 1), INTERVAL);
    return () => clearTimeout(timer);
  });

  const use = (i: number) => {
    setPlaying(false);
    show(i);
  };

  const onScroll = () => {
    const track = trackRef.current!;
    const current = Math.round(track.scrollLeft / track.clientWidth);
    if (current === index) return;
    setIndex(current);
    if (swiping.current) setPlaying(false);
  };

  return (
    <div
      className="slider"
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div
        className="slider__track"
        ref={trackRef}
        onScroll={onScroll}
        onTouchStart={() => (swiping.current = true)}
        onWheel={(e) => (swiping.current = Math.abs(e.deltaX) > Math.abs(e.deltaY))}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHeld(false)}
      >
        {slots.map((slot) => {
          const { file, alt }: { file?: string; alt: string } = PICTURES[slot];
          return (
            <div className="slider__slide" key={slot}>
              <img src={`/assets/images/pages/${file}.webp`} alt={alt} loading="lazy" draggable={false} />
            </div>
          );
        })}
      </div>
      <div className="slider__bar">
        <div className="slider__dots">
          {slots.map((slot, i) => (
            <button
              type="button"
              key={slot}
              aria-label={`Show picture ${i + 1} of ${slots.length}`}
              aria-current={i === index || undefined}
              onClick={() => use(i)}
            />
          ))}
        </div>
        <div className="slider__ctrl">
          <button
            type="button"
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => {
              swiping.current = false;
              setHeld(false);
              setPlaying(!playing);
            }}
          >
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
          <button type="button" aria-label="Previous picture" onClick={() => use(index - 1)}>
            <Icon name="chevronLeft" />
          </button>
          <button type="button" aria-label="Next picture" onClick={() => use(index + 1)}>
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </div>
  );
}
