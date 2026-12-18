'use client';

import { useEffect } from 'react';
import { onScroll, prefersReducedMotion } from '@/lib/motion';

/** Drifts every [data-speed] element on the page as it scrolls past the middle of the screen. */
export function Parallax() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const items = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
    return onScroll(() =>
      items.forEach((el) => {
        const { top, height } = el.getBoundingClientRect();
        const offset = (top + height / 2 - innerHeight / 2) * Number(el.dataset.speed);
        const base = el.closest('.card__media') ? 'scale(1.12) ' : '';
        el.style.transform = `${base}translateY(${offset.toFixed(1)}px)`;
      }),
    );
  }, []);
  return null;
}
